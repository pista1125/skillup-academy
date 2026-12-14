import {
  Timestamp,
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import {
  DEFAULT_LIVE_SETTINGS,
  buildLiveSchedule,
  type LiveClassSettings,
  type LiveDay,
  type LiveKind,
} from '@/components/math/graduation/live/schedule';

/**
 * Élő érettségi órák – Firestore-adatmodell
 *  - config/live_classes           árak, regisztráció nyitva, alapidőpontok (nyilvános olvasás, admin írás)
 *  - live_sessions/{YYYY-MM-DD}    az alkalmak (nyilvános olvasás, admin írás) – a Meet-link NINCS benne
 *  - live_private/meet             { url } – csak fizetett résztvevő (live_participants/{uid} létezik) és admin
 *  - live_registrations/{uid}__{sessionId}  egy diák egy alkalomra (a webhook írja; a diák a sajátját olvassa)
 *  - live_participants/{uid}       { sessionIds[] } – a Meet-link olvasási jogához és a profilhoz
 *  - live_orders/{stripeSessionId} megrendelések naplója (admin olvas, csak a function ír)
 * Az óra PDF-je a Storage live_classes/{sessionId}.pdf útvonalán van, nem nyilvános.
 */

export type LiveSessionStatus = 'scheduled' | 'cancelled';

export interface LiveSession {
  id: string;
  week: number;
  day: LiveDay;
  kind: LiveKind;
  topicId: string | null;
  title: string;
  description: string;
  startsAt: Date;
  durationMin: number;
  status: LiveSessionStatus;
  materialPath: string | null;
}

export interface LiveRegistration {
  id: string;
  uid: string;
  sessionId: string;
  name: string;
  email: string;
  source: string;
}

const settingsRef = doc(db, 'config', 'live_classes');
const meetRef = doc(db, 'live_private', 'meet');

const toDate = (v: unknown): Date => (v instanceof Timestamp ? v.toDate() : new Date(String(v)));

export function subscribeLiveSettings(cb: (s: LiveClassSettings) => void): () => void {
  return onSnapshot(
    settingsRef,
    (snap) => cb({ ...DEFAULT_LIVE_SETTINGS, ...(snap.exists() ? (snap.data() as Partial<LiveClassSettings>) : {}) }),
    () => cb(DEFAULT_LIVE_SETTINGS),
  );
}

export async function saveLiveSettings(s: LiveClassSettings): Promise<void> {
  await setDoc(settingsRef, { ...s, updatedAt: serverTimestamp() }, { merge: true });
}

export function subscribeLiveSessions(cb: (rows: LiveSession[]) => void, onError?: (e: Error) => void): () => void {
  return onSnapshot(
    query(collection(db, 'live_sessions'), orderBy('startsAt')),
    (snap) =>
      cb(
        snap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            week: Number(x.week),
            day: x.day as LiveDay,
            kind: x.kind as LiveKind,
            topicId: (x.topicId as string | null) ?? null,
            title: String(x.title || ''),
            description: String(x.description || ''),
            startsAt: toDate(x.startsAt),
            durationMin: Number(x.durationMin) || 60,
            status: (x.status as LiveSessionStatus) || 'scheduled',
            materialPath: (x.materialPath as string | null) ?? null,
          };
        }),
      ),
    (e) => onError?.(e),
  );
}

/** Létrehozza az alapórarend hiányzó alkalmait; a meglévőkhöz nem nyúl. Visszaadja az újak számát. */
export async function seedMissingSessions(settings: LiveClassSettings): Promise<number> {
  const existing = new Set((await getDocs(collection(db, 'live_sessions'))).docs.map((d) => d.id));
  const batch = writeBatch(db);
  let n = 0;
  for (const s of buildLiveSchedule(settings)) {
    if (existing.has(s.id)) continue;
    batch.set(doc(db, 'live_sessions', s.id), {
      week: s.week,
      day: s.day,
      kind: s.kind,
      topicId: s.topicId,
      title: s.title,
      description: s.description,
      startsAt: Timestamp.fromDate(new Date(s.startsAtIso)),
      durationMin: s.durationMin,
      status: 'scheduled',
      materialPath: null,
      createdAt: serverTimestamp(),
    });
    n++;
  }
  if (n) await batch.commit();
  return n;
}

export async function updateLiveSession(
  id: string,
  patch: Partial<Pick<LiveSession, 'title' | 'description' | 'startsAt' | 'durationMin' | 'status'>>,
): Promise<void> {
  const data: Record<string, unknown> = { ...patch, updatedAt: serverTimestamp() };
  if (patch.startsAt) data.startsAt = Timestamp.fromDate(patch.startsAt);
  await updateDoc(doc(db, 'live_sessions', id), data);
}

export async function uploadLiveMaterial(sessionId: string, file: File): Promise<void> {
  const path = `live_classes/${sessionId}.pdf`;
  await uploadBytes(ref(storage, path), file, { contentType: 'application/pdf' });
  await updateDoc(doc(db, 'live_sessions', sessionId), {
    materialPath: path,
    materialUpdatedAt: serverTimestamp(),
  });
}

export async function liveMaterialUrl(path: string): Promise<string> {
  return getDownloadURL(ref(storage, path));
}

export function subscribeMeetLink(cb: (url: string | null) => void): () => void {
  return onSnapshot(meetRef, (snap) => cb(snap.exists() ? String(snap.get('url') || '') || null : null), () => cb(null));
}

export async function saveMeetLink(url: string): Promise<void> {
  await setDoc(meetRef, { url: url.trim(), updatedAt: serverTimestamp() }, { merge: true });
}

/** Admin: az összes regisztráció (a résztvevőlistákhoz). */
export function subscribeAllRegistrations(cb: (rows: LiveRegistration[]) => void): () => void {
  return onSnapshot(
    collection(db, 'live_registrations'),
    (snap) =>
      cb(
        snap.docs.map((d) => ({
          id: d.id,
          uid: String(d.get('uid') || ''),
          sessionId: String(d.get('sessionId') || ''),
          name: String(d.get('name') || ''),
          email: String(d.get('email') || ''),
          source: String(d.get('source') || ''),
        })),
      ),
    () => cb([]),
  );
}

/** datetime-local input értéke ↔ Date (a böngésző helyi idejében, ami a felhasználónál Budapest). */
export function toLocalInputValue(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

export const formatSessionDate = (d: Date) =>
  d.toLocaleString('hu-HU', { month: 'long', day: 'numeric', weekday: 'long', hour: '2-digit', minute: '2-digit' });
