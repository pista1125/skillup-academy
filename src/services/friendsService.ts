// Közös barátkezelés (Profil → Barátaim, Sakk, Torpedó, Villámszámolás párbaj …).
// Adat: `friends/{id}` = { user_id: küldő, friend_id: címzett, status: 'pending' | 'accepted', created_at }.
// Kölcsönös elfogadás: a kérés a címzett jóváhagyásáig `pending`. Ha a címzett is kérést küldene
// a küldőnek, az a meglévő kérés elfogadását jelenti. Elutasítás/visszavonás/törlés = a dokumentum törlése.
import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  updateDoc,
  where,
  type QueryConstraint,
} from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { ChessService, type ChessProfile } from '@/lib/chess/ChessService';

const COL = 'friends';

export interface FriendLinkDoc {
  id: string;
  user_id: string;
  friend_id: string;
  status: string;
  created_at?: string;
}

export interface FriendPerson {
  id: string;
  full_name: string;
  avatar_url?: string;
  user_code?: string;
  role?: string;
}

export interface FriendRequest extends FriendPerson {
  /** A `friends` dokumentum azonosítója. */
  requestId: string;
}

export interface FriendsSummary {
  friendIds: string[];
  incoming: { requestId: string; otherId: string }[];
  outgoing: { requestId: string; otherId: string }[];
}

export type SendResult = 'sent' | 'accepted' | 'already-friends' | 'already-sent' | 'self';

/** A bejelentkezett felhasználó azonosítói (a régi, átköltöztetett fiók aliasával együtt). */
export function myFriendIds(user: Pick<User, 'uid' | 'email'> | null | undefined): string[] {
  return user ? ChessService.getUserUids(user) : [];
}

/** `==` egy azonosítóra (a szabályok így tudják igazolni a lekérdezést), `in` többre. */
function idFilter(field: 'user_id' | 'friend_id', ids: string[]): QueryConstraint {
  return ids.length === 1 ? where(field, '==', ids[0]) : where(field, 'in', ids);
}

/** A saját kapcsolat-dokumentumokból: barátok, beérkező és elküldött kérések. */
export function summarizeLinks(links: FriendLinkDoc[], myIds: string[]): FriendsSummary {
  const mine = new Set(myIds);
  const friends = new Set<string>();
  const incoming = new Map<string, string>();
  const outgoing = new Map<string, string>();
  for (const l of links) {
    const iSent = mine.has(l.user_id);
    const other = iSent ? l.friend_id : l.user_id;
    if (!other || mine.has(other)) continue;
    if (l.status === 'accepted') friends.add(other);
    else if (l.status === 'pending') {
      if (iSent) outgoing.set(other, l.id);
      else incoming.set(other, l.id);
    }
  }
  const strip = (m: Map<string, string>) =>
    [...m.entries()].filter(([other]) => !friends.has(other)).map(([otherId, requestId]) => ({ otherId, requestId }));
  return {
    friendIds: [...friends],
    incoming: strip(incoming),
    // Ha kölcsönösen függő kérés van, a beérkező az erősebb (elfogadható).
    outgoing: strip(outgoing).filter((o) => !incoming.has(o.otherId)),
  };
}

/** Mit tegyen a kérés-küldés a két fél közötti meglévő dokumentumok alapján. */
export function decideRequest(
  existing: FriendLinkDoc[],
  meIds: string[],
  otherId: string,
): { kind: 'create' } | { kind: 'accept'; requestId: string } | { kind: Exclude<SendResult, 'sent' | 'accepted'> } {
  if (meIds.includes(otherId)) return { kind: 'self' };
  if (existing.some((l) => l.status === 'accepted')) return { kind: 'already-friends' };
  const incoming = existing.find((l) => l.status === 'pending' && l.user_id === otherId);
  if (incoming) return { kind: 'accept', requestId: incoming.id };
  if (existing.some((l) => l.status === 'pending' && meIds.includes(l.user_id))) return { kind: 'already-sent' };
  return { kind: 'create' };
}

// ---------- Profilok (név, avatar, kód) gyorsítótárral ----------

const profileCache = new Map<string, Promise<FriendPerson>>();

export function resolvePerson(uid: string): Promise<FriendPerson> {
  let p = profileCache.get(uid);
  if (!p) {
    p = ChessService.getProfileDetails(uid).then((d: ChessProfile) => ({
      id: uid,
      full_name: d.full_name || 'Diáktárs',
      avatar_url: d.avatar_url,
      user_code: d.user_code,
      role: d.role,
    }));
    p.catch(() => profileCache.delete(uid));
    profileCache.set(uid, p);
  }
  return p;
}

// ---------- Műveletek ----------

function currentIds(): string[] {
  const ids = myFriendIds(auth.currentUser);
  if (ids.length === 0) throw new Error('Nem vagy bejelentkezve.');
  return ids;
}

async function linksBetween(meIds: string[], otherId: string): Promise<FriendLinkDoc[]> {
  const [a, b] = await Promise.all([
    getDocs(query(collection(db, COL), idFilter('user_id', meIds), where('friend_id', '==', otherId))),
    getDocs(query(collection(db, COL), where('user_id', '==', otherId), idFilter('friend_id', meIds))),
  ]);
  return [...a.docs, ...b.docs].map((d) => ({ id: d.id, ...(d.data() as Omit<FriendLinkDoc, 'id'>) }));
}

/** Diák/tanár keresése a 6 jegyű kódja alapján (saját magát nem adja vissza). */
export async function findByCode(code: string): Promise<FriendPerson | null> {
  const p = await ChessService.searchByCode(code);
  if (!p) return null;
  if (myFriendIds(auth.currentUser).includes(p.id)) return null;
  return { id: p.id, full_name: p.full_name, avatar_url: p.avatar_url, user_code: p.user_code, role: p.role };
}

export async function sendFriendRequest(otherId: string): Promise<SendResult> {
  const meIds = currentIds();
  const decision = decideRequest(await linksBetween(meIds, otherId), meIds, otherId);
  if (decision.kind === 'accept') {
    await acceptFriendRequest(decision.requestId);
    return 'accepted';
  }
  if (decision.kind === 'create') {
    await addDoc(collection(db, COL), {
      user_id: auth.currentUser!.uid,
      friend_id: otherId,
      status: 'pending',
      created_at: new Date().toISOString(),
    });
    return 'sent';
  }
  return decision.kind;
}

export async function acceptFriendRequest(requestId: string): Promise<void> {
  await updateDoc(doc(db, COL, requestId), { status: 'accepted' });
}

/** Beérkező kérés elutasítása vagy saját kérés visszavonása. */
export async function dropFriendRequest(requestId: string): Promise<void> {
  await deleteDoc(doc(db, COL, requestId));
}

export async function removeFriend(otherId: string): Promise<void> {
  const links = await linksBetween(currentIds(), otherId);
  await Promise.all(links.map((l) => deleteDoc(doc(db, COL, l.id))));
}

/** Magyar visszajelzés a kérés-küldés eredményéhez. */
export function sendResultMessage(result: SendResult, name: string): { ok: boolean; text: string } {
  switch (result) {
    case 'sent':
      return { ok: true, text: `Barátkérés elküldve: ${name}. Ha elfogadja, felkerül a barátaid közé.` };
    case 'accepted':
      return { ok: true, text: `${name} már jelölt téged – mostantól barátok vagytok!` };
    case 'already-friends':
      return { ok: true, text: `${name} már a barátod.` };
    case 'already-sent':
      return { ok: true, text: `${name} még nem válaszolt a korábbi kérésedre.` };
    case 'self':
      return { ok: false, text: 'Ez a saját kódod.' };
  }
}

// ---------- Élő feliratkozás ----------

export function subscribeFriendLinks(
  meIds: string[],
  onChange: (links: FriendLinkDoc[]) => void,
  onError?: (e: Error) => void,
): () => void {
  const parts: [FriendLinkDoc[], FriendLinkDoc[]] = [[], []];
  const ready = [false, false];
  const emit = () => {
    if (ready[0] && ready[1]) onChange([...parts[0], ...parts[1]]);
  };
  const listen = (i: 0 | 1, field: 'user_id' | 'friend_id') =>
    onSnapshot(
      query(collection(db, COL), idFilter(field, meIds)),
      (snap) => {
        parts[i] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FriendLinkDoc, 'id'>) }));
        ready[i] = true;
        emit();
      },
      (e) => onError?.(e),
    );
  const u1 = listen(0, 'user_id');
  const u2 = listen(1, 'friend_id');
  return () => {
    u1();
    u2();
  };
}

export interface FriendsState {
  loading: boolean;
  friends: FriendPerson[];
  incoming: FriendRequest[];
  outgoing: FriendRequest[];
  /** Kapcsolat egy adott személlyel (a kereső gombjaihoz). */
  relationOf: (uid: string) => 'friend' | 'incoming' | 'outgoing' | 'none';
}

/** Élő barátlista + kérések a bejelentkezett felhasználónak. */
export function useFriends(): FriendsState {
  const { user } = useAuth();
  const [summary, setSummary] = useState<FriendsSummary | null>(null);
  const [people, setPeople] = useState<Record<string, FriendPerson>>({});

  useEffect(() => {
    setSummary(null);
    if (!user) return;
    const ids = myFriendIds(user);
    return subscribeFriendLinks(
      ids,
      (links) => setSummary(summarizeLinks(links, ids)),
      (e) => {
        console.warn('Barátlista betöltése sikertelen:', e);
        setSummary({ friendIds: [], incoming: [], outgoing: [] });
      },
    );
  }, [user]);

  useEffect(() => {
    if (!summary) return;
    const ids = [...summary.friendIds, ...summary.incoming.map((r) => r.otherId), ...summary.outgoing.map((r) => r.otherId)];
    const missing = ids.filter((id) => !people[id]);
    if (missing.length === 0) return;
    let alive = true;
    Promise.all(missing.map(resolvePerson)).then((list) => {
      if (!alive) return;
      setPeople((prev) => {
        const next = { ...prev };
        for (const p of list) next[p.id] = p;
        return next;
      });
    });
    return () => {
      alive = false;
    };
  }, [summary, people]);

  return useMemo(() => {
    const person = (id: string): FriendPerson => people[id] ?? { id, full_name: '…' };
    const byName = (a: FriendPerson, b: FriendPerson) => a.full_name.localeCompare(b.full_name, 'hu');
    const s = summary ?? { friendIds: [], incoming: [], outgoing: [] };
    const friendSet = new Set(s.friendIds);
    const inSet = new Set(s.incoming.map((r) => r.otherId));
    const outSet = new Set(s.outgoing.map((r) => r.otherId));
    return {
      loading: !!user && summary === null,
      friends: s.friendIds.map(person).sort(byName),
      incoming: s.incoming.map((r) => ({ ...person(r.otherId), requestId: r.requestId })),
      outgoing: s.outgoing.map((r) => ({ ...person(r.otherId), requestId: r.requestId })),
      relationOf: (uid: string) =>
        friendSet.has(uid) ? 'friend' : inSet.has(uid) ? 'incoming' : outSet.has(uid) ? 'outgoing' : 'none',
    };
  }, [summary, people, user]);
}
