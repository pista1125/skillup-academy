/**
 * Villámszámolás – Firestore-adatréteg.
 *
 * Gyűjtemények:
 *  - speedmath_sessions/{id}               tanári (élő) játék: beállítások, kód, állapot, körök eredménye
 *  - speedmath_sessions/{id}/players/{pid} játékosok élő pontszáma (pid = uid, vendégnél „guest_…”)
 *  - speedmath_invites/{id}                meghívó egy diáknak (a fejléc melletti értesítéshez)
 *  - speedmath_results/{id}                egy bejelentkezett diák egy lejátszott köre (egyéni vagy élő)
 */
import { db } from '@/lib/firebase';
import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import type { RoundResult } from '@/components/math/games/villamszamolas/engine/types';

export type SessionStatus = 'lobby' | 'running' | 'finished' | 'closed';

export interface StandingRow {
  name: string;
  uid: string | null;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
}

export interface RoundSummary {
  round: number;
  endedAtMs: number;
  typeIds: string[];
  durationSec: number;
  standings: StandingRow[];
}

export interface SpeedMathSession {
  id: string;
  hostId: string;
  hostName: string;
  classId: string | null;
  className: string | null;
  code: string;
  typeIds: string[];
  durationSec: number;
  seed: number;
  round: number;
  status: SessionStatus;
  startedAtMs: number | null;
  createdAtMs: number;
  rounds?: RoundSummary[];
}

export interface SpeedMathPlayer {
  id: string;
  name: string;
  uid: string | null;
  guest: boolean;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
  finished: boolean;
  round: number;
  joinedAtMs: number;
  updatedAtMs: number;
}

export interface SpeedMathInvite {
  id: string;
  sessionId: string;
  profile_id: string;
  hostId: string;
  hostName: string;
  className: string | null;
  code: string;
  status: 'pending' | 'accepted' | 'dismissed';
  createdAtMs: number;
}

/** Tömörített válasz a statisztikához: típus, kulcs (szorzótábla-hőtérkép), helyes-e, idő. */
export interface StoredItem {
  t: string;
  k?: string;
  ok: boolean;
  ms: number;
}

export interface SpeedMathResultDoc {
  id: string;
  userId: string;
  userName: string;
  mode: 'solo' | 'live';
  sessionId: string | null;
  classId: string | null;
  typeIds: string[];
  durationSec: number;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
  createdAtMs: number;
  items: StoredItem[];
  /** Legfeljebb 20 rontott kérdés szövegesen (kérdés, adott, helyes). */
  wrong: { p: string; g: string; c: string }[];
}

const SESSIONS = 'speedmath_sessions';
const INVITES = 'speedmath_invites';
const RESULTS = 'speedmath_results';

/** Ennél régebbi tanári játékhoz kóddal már nem lehet csatlakozni. */
export const SESSION_MAX_AGE_MS = 6 * 60 * 60 * 1000;
/** Ennél régebbi meghívót nem mutatunk. */
export const INVITE_MAX_AGE_MS = 3 * 60 * 60 * 1000;

const randomCode = () => String(Math.floor(100000 + Math.random() * 900000));

// ---------------------------------------------------------------------------
// Sorrend
// ---------------------------------------------------------------------------

/** Rangsor: több pont → pontosabb → gyorsabb átlagos válaszidő. */
export function rankPlayers<T extends { score: number; answered: number; correct: number; avgMs: number }>(rows: T[]): T[] {
  const acc = (r: T) => (r.answered ? r.correct / r.answered : 0);
  return [...rows].sort(
    (a, b) => b.score - a.score || acc(b) - acc(a) || (a.avgMs || Infinity) - (b.avgMs || Infinity),
  );
}

// ---------------------------------------------------------------------------
// Tanári játék (session)
// ---------------------------------------------------------------------------

export async function createSession(input: {
  hostId: string;
  hostName: string;
  classId: string | null;
  className: string | null;
  typeIds: string[];
  durationSec: number;
  seed: number;
}): Promise<SpeedMathSession> {
  // olyan kód kell, amely épp nincs használatban
  let code = randomCode();
  for (let i = 0; i < 5; i++) {
    const snap = await getDocs(query(collection(db, SESSIONS), where('code', '==', code)));
    const busy = snap.docs.some((d) => {
      const s = d.data() as SpeedMathSession;
      return s.status !== 'closed' && Date.now() - s.createdAtMs < SESSION_MAX_AGE_MS;
    });
    if (!busy) break;
    code = randomCode();
  }
  const data: Omit<SpeedMathSession, 'id'> = {
    ...input,
    code,
    round: 1,
    status: 'lobby',
    startedAtMs: null,
    createdAtMs: Date.now(),
    rounds: [],
  };
  const ref = await addDoc(collection(db, SESSIONS), data);
  return { id: ref.id, ...data };
}

export function subscribeSession(id: string, cb: (s: SpeedMathSession | null) => void, onError?: (e: Error) => void): Unsubscribe {
  return onSnapshot(
    doc(db, SESSIONS, id),
    (snap) => cb(snap.exists() ? ({ id: snap.id, ...snap.data() } as SpeedMathSession) : null),
    (e) => onError?.(e),
  );
}

export function subscribePlayers(sessionId: string, cb: (players: SpeedMathPlayer[]) => void): Unsubscribe {
  return onSnapshot(collection(db, SESSIONS, sessionId, 'players'), (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as SpeedMathPlayer));
  });
}

/** A legutóbbi, még élő játék a kód alapján. */
export async function findSessionByCode(code: string): Promise<SpeedMathSession | null> {
  const snap = await getDocs(query(collection(db, SESSIONS), where('code', '==', code)));
  const live = snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as SpeedMathSession)
    .filter((s) => s.status !== 'closed' && Date.now() - s.createdAtMs < SESSION_MAX_AGE_MS)
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
  return live[0] ?? null;
}

export async function getSession(id: string): Promise<SpeedMathSession | null> {
  const snap = await getDoc(doc(db, SESSIONS, id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as SpeedMathSession) : null;
}

export async function startRound(sessionId: string): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId), { status: 'running', startedAtMs: Date.now() });
}

export async function finishRound(session: SpeedMathSession, players: SpeedMathPlayer[]): Promise<void> {
  const standings: StandingRow[] = rankPlayers(players.filter((p) => p.round === session.round)).map((p) => ({
    name: p.name,
    uid: p.uid,
    score: p.score,
    answered: p.answered,
    correct: p.correct,
    avgMs: Math.round(p.avgMs),
  }));
  const summary: RoundSummary = {
    round: session.round,
    endedAtMs: Date.now(),
    typeIds: session.typeIds,
    durationSec: session.durationSec,
    standings,
  };
  await updateDoc(doc(db, SESSIONS, session.id), { status: 'finished', rounds: arrayUnion(summary) });
}

/** Új kör ugyanazokkal (vagy módosított) beállításokkal; a játékosok pontszáma nullázódik. */
export async function newRound(
  session: SpeedMathSession,
  players: SpeedMathPlayer[],
  settings: { typeIds: string[]; durationSec: number; seed: number },
): Promise<void> {
  const round = session.round + 1;
  const batch = writeBatch(db);
  batch.update(doc(db, SESSIONS, session.id), {
    ...settings,
    round,
    status: 'lobby',
    startedAtMs: null,
  });
  for (const p of players) {
    batch.update(doc(db, SESSIONS, session.id, 'players', p.id), {
      score: 0, answered: 0, correct: 0, avgMs: 0, finished: false, round, updatedAtMs: Date.now(),
    });
  }
  await batch.commit();
}

export async function closeSession(sessionId: string): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId), { status: 'closed' });
}

export async function removePlayer(sessionId: string, playerId: string): Promise<void> {
  await deleteDoc(doc(db, SESSIONS, sessionId, 'players', playerId));
}

/**
 * Csatlakozás. Ha a kör már elindult, a játékos az előző kör számát kapja, így a futó
 * kör rangsorába és a „mindenki végzett” figyelésbe nem számít bele; a következő körre
 * a tanár nullázása őt is átállítja.
 */
export async function joinSession(
  session: SpeedMathSession,
  player: { id: string; name: string; uid: string | null },
): Promise<void> {
  const now = Date.now();
  const round = session.status === 'lobby' ? session.round : session.round - 1;
  const data: Omit<SpeedMathPlayer, 'id'> = {
    name: player.name,
    uid: player.uid,
    guest: player.uid === null,
    score: 0,
    answered: 0,
    correct: 0,
    avgMs: 0,
    finished: false,
    round,
    joinedAtMs: now,
    updatedAtMs: now,
  };
  await setDoc(doc(db, SESSIONS, session.id, 'players', player.id), data);
}

export async function updatePlayer(
  sessionId: string,
  playerId: string,
  patch: Partial<Pick<SpeedMathPlayer, 'score' | 'answered' | 'correct' | 'avgMs' | 'finished' | 'round'>>,
): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId, 'players', playerId), { ...patch, updatedAtMs: Date.now() });
}

export async function fetchHostSessions(hostId: string, classId: string): Promise<SpeedMathSession[]> {
  const snap = await getDocs(
    query(collection(db, SESSIONS), where('hostId', '==', hostId), where('classId', '==', classId)),
  );
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as SpeedMathSession)
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
}

// ---------------------------------------------------------------------------
// Meghívók
// ---------------------------------------------------------------------------

export async function sendInvites(session: SpeedMathSession, studentIds: string[]): Promise<number> {
  const ids = [...new Set(studentIds.filter(Boolean))];
  // Firestore-batch legfeljebb 500 írás
  for (let i = 0; i < ids.length; i += 400) {
    const batch = writeBatch(db);
    for (const uid of ids.slice(i, i + 400)) {
      const ref = doc(collection(db, INVITES));
      const data: Omit<SpeedMathInvite, 'id'> = {
        sessionId: session.id,
        profile_id: uid,
        hostId: session.hostId,
        hostName: session.hostName,
        className: session.className,
        code: session.code,
        status: 'pending',
        createdAtMs: Date.now(),
      };
      batch.set(ref, data);
    }
    await batch.commit();
  }
  return ids.length;
}

export function subscribeMyInvites(uid: string, cb: (invites: SpeedMathInvite[]) => void): Unsubscribe {
  const q = query(collection(db, INVITES), where('profile_id', '==', uid), where('status', '==', 'pending'));
  return onSnapshot(
    q,
    (snap) => {
      const fresh = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }) as SpeedMathInvite)
        .filter((i) => Date.now() - i.createdAtMs < INVITE_MAX_AGE_MS)
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      cb(fresh);
    },
    () => cb([]),
  );
}

export async function setInviteStatus(inviteId: string, status: 'accepted' | 'dismissed'): Promise<void> {
  await updateDoc(doc(db, INVITES, inviteId), { status });
}

/** Egy session összes, még függő meghívóját lezárja (pl. ha a tanár befejezi a játékot). */
export async function dismissSessionInvites(sessionId: string, hostId: string): Promise<void> {
  const snap = await getDocs(
    query(collection(db, INVITES), where('sessionId', '==', sessionId), where('hostId', '==', hostId)),
  );
  const pending = snap.docs.filter((d) => d.data().status === 'pending');
  for (let i = 0; i < pending.length; i += 400) {
    const batch = writeBatch(db);
    for (const d of pending.slice(i, i + 400)) batch.delete(d.ref);
    await batch.commit();
  }
}

// ---------------------------------------------------------------------------
// Eredmények (csak bejelentkezett diák)
// ---------------------------------------------------------------------------

export async function saveResult(input: {
  userId: string;
  userName: string;
  mode: 'solo' | 'live';
  sessionId: string | null;
  classId: string | null;
  result: RoundResult;
}): Promise<void> {
  const { result } = input;
  const data: Omit<SpeedMathResultDoc, 'id'> = {
    userId: input.userId,
    userName: input.userName,
    mode: input.mode,
    sessionId: input.sessionId,
    classId: input.classId,
    typeIds: result.typeIds,
    durationSec: result.durationSec,
    score: result.score,
    answered: result.answered,
    correct: result.correct,
    avgMs: Math.round(result.avgMs),
    createdAtMs: Date.now(),
    items: result.items.slice(0, 400).map((it) => {
      const s: StoredItem = { t: it.typeId, ok: it.ok, ms: Math.round(it.ms) };
      if (it.key) s.k = it.key;
      return s;
    }),
    wrong: result.items
      .filter((it) => !it.ok)
      .slice(0, 20)
      .map((it) => ({ p: it.prompt, g: it.given.slice(0, 30), c: it.correct })),
  };
  await addDoc(collection(db, RESULTS), data);
}

/** Az osztály diákjainak összes eredménye (30-as „in” csomagokban). */
export async function fetchResultsForUsers(userIds: string[]): Promise<SpeedMathResultDoc[]> {
  const ids = [...new Set(userIds.filter(Boolean))];
  const out: SpeedMathResultDoc[] = [];
  for (let i = 0; i < ids.length; i += 30) {
    const snap = await getDocs(query(collection(db, RESULTS), where('userId', 'in', ids.slice(i, i + 30))));
    snap.forEach((d) => out.push({ id: d.id, ...d.data() } as SpeedMathResultDoc));
  }
  return out.sort((a, b) => b.createdAtMs - a.createdAtMs);
}
