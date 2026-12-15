import {
  Timestamp,
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import {
  DEFAULT_LIVE_SETTINGS,
  buildLiveSchedule,
  type LiveClassSettings,
  type LiveDay,
  type LiveKind,
  type LiveScheduleSettings,
  type ScheduleChange,
} from '@/components/math/graduation/live/schedule';

/**
 * Élő érettségi órák – Firestore-adatmodell
 *  - config/live_classes           árak, regisztráció nyitva, alapidőpontok (nyilvános olvasás, admin írás)
 *  - live_sessions/{YYYY-MM-DD}    (állandó azonosító, NEM a tényleges dátum: az a startsAt) az alkalmak (nyilvános olvasás, admin írás) – a Meet-link NINCS benne
 *  - live_private/meet             { url } – csak fizetett résztvevő (live_participants/{uid} létezik) és admin
 *  - live_registrations/{uid}__{sessionId}  egy diák egy alkalomra (a webhook írja; a diák a sajátját olvassa)
 *  - live_participants/{uid}       { sessionIds[] } – a Meet-link olvasási jogához és a profilhoz
 *  - live_orders/{stripeSessionId} megrendelések naplója (admin olvas, csak a function ír)
 *  - live_materials/{sessionId}(+chunks) az óra PDF-je – admin és az alkalomra regisztrált diák olvassa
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

export async function saveLiveSettings(s: Partial<LiveClassSettings>): Promise<void> {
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

/** Új időpontnál az emlékeztetők újra kimennek, ezért a korábbi „elküldve” jelzőket töröljük. */
const resetReminders = () => ({ reminder24SentAt: deleteField(), reminder1hSentAt: deleteField() });

/** Az ütemezés mentése, és vele együtt a kiválasztott meglévő órák áthelyezése (egyszerre, vagy sehogy). */
export async function applyLiveSchedule(s: LiveScheduleSettings, changes: ScheduleChange[]): Promise<void> {
  const batch = writeBatch(db);
  batch.set(settingsRef, { ...s, updatedAt: serverTimestamp() }, { merge: true });
  for (const c of changes) {
    const moved = c.to.getTime() !== c.from.getTime();
    batch.update(doc(db, 'live_sessions', c.id), {
      startsAt: Timestamp.fromDate(c.to),
      durationMin: c.durationMin,
      updatedAt: serverTimestamp(),
      ...(moved ? resetReminders() : {}),
    });
  }
  await batch.commit();
}

/** A startsAt-ot csak akkor add meg, ha tényleg változott (az emlékeztetők ilyenkor újraindulnak). */
export async function updateLiveSession(
  id: string,
  patch: Partial<Pick<LiveSession, 'title' | 'description' | 'startsAt' | 'durationMin' | 'status'>>,
): Promise<void> {
  const data: Record<string, unknown> = { ...patch, updatedAt: serverTimestamp() };
  if (patch.startsAt) Object.assign(data, { startsAt: Timestamp.fromDate(patch.startsAt) }, resetReminders());
  await updateDoc(doc(db, 'live_sessions', id), data);
}

/**
 * Az óra PDF-je a Firestore-ban van, base64-darabokban (a dokumentumméret-korlát 1 MiB):
 *   live_materials/{sessionId}            { chunks, size, fileName, updatedAt }
 *   live_materials/{sessionId}/chunks/{i} { data }
 * Szándékosan nem a Storage-ban: ott a globális szabály mindent nyilvánossá tesz, és a kivétel
 * élesben kipróbálva letiltotta a többi fájlt is (2026-12-14).
 */
const CHUNK_CHARS = 700_000;
export const MAX_MATERIAL_BYTES = 8 * 1024 * 1024;

function toBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

/** PDF mentése darabolva: {coll}/{sessionId} (meta) + {coll}/{sessionId}/chunks/{i}. */
async function saveChunkedPdf(coll: string, sessionId: string, file: File): Promise<void> {
  if (file.size > MAX_MATERIAL_BYTES) throw new Error('A PDF legfeljebb 8 MB lehet.');
  const b64 = toBase64(await file.arrayBuffer());
  const parts: string[] = [];
  for (let i = 0; i < b64.length; i += CHUNK_CHARS) parts.push(b64.slice(i, i + CHUNK_CHARS));

  const base = doc(db, coll, sessionId);
  const old = await getDocs(collection(base, 'chunks'));
  // Darabonként külön írás: egy batch legfeljebb 10 MiB lehet.
  for (const d of old.docs) if (Number(d.id) >= parts.length) await deleteDoc(d.ref);
  for (let i = 0; i < parts.length; i++) await setDoc(doc(base, 'chunks', String(i)), { data: parts[i] });
  await setDoc(base, { chunks: parts.length, size: file.size, fileName: file.name, updatedAt: serverTimestamp() });
}

async function loadChunkedPdfUrl(coll: string, sessionId: string, missing: string): Promise<string> {
  const base = doc(db, coll, sessionId);
  const meta = await getDoc(base);
  if (!meta.exists()) throw new Error(missing);
  const n = Number(meta.get('chunks')) || 0;
  const parts = await Promise.all(Array.from({ length: n }, (_, i) => getDoc(doc(base, 'chunks', String(i)))));
  const bin = atob(parts.map((p) => String(p.get('data') || '')).join(''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
}

export async function uploadLiveMaterial(sessionId: string, file: File): Promise<void> {
  await saveChunkedPdf('live_materials', sessionId, file);
  await updateDoc(doc(db, 'live_sessions', sessionId), {
    materialPath: `live_materials/${sessionId}`,
    materialUpdatedAt: serverTimestamp(),
  });
}

/** A PDF letöltése (admin, illetve az adott alkalomra regisztrált diák) → blob URL. */
export function liveMaterialUrl(sessionId: string): Promise<string> {
  return loadChunkedPdfUrl('live_materials', sessionId, 'Ehhez az órához még nincs PDF.');
}

/**
 * Tanári anyag (pl. megoldókulcs): CSAK admin olvashatja (live_teacher), a diákoknak semmilyen
 * úton nem megy ki – az emlékeztetők és a „PDF kiküldése” csak a live_materials-t látják.
 * A nyilvános live_sessions dokumentumba szándékosan nem írunk róla semmit.
 */
export interface TeacherMaterialMeta {
  fileName: string;
  size: number;
}

export function subscribeTeacherMaterials(cb: (m: Map<string, TeacherMaterialMeta>) => void): () => void {
  return onSnapshot(
    collection(db, 'live_teacher'),
    (snap) => cb(new Map(snap.docs.map((d) => [d.id, { fileName: String(d.get('fileName') || ''), size: Number(d.get('size')) || 0 }]))),
    () => cb(new Map()),
  );
}

export function uploadTeacherMaterial(sessionId: string, file: File): Promise<void> {
  return saveChunkedPdf('live_teacher', sessionId, file);
}

export function teacherMaterialUrl(sessionId: string): Promise<string> {
  return loadChunkedPdfUrl('live_teacher', sessionId, 'Ehhez az órához nincs tanári anyag.');
}

export async function deleteTeacherMaterial(sessionId: string): Promise<void> {
  const base = doc(db, 'live_teacher', sessionId);
  const old = await getDocs(collection(base, 'chunks'));
  for (const d of old.docs) await deleteDoc(d.ref);
  await deleteDoc(base);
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

/** A bejelentkezett diák saját regisztrációi (alkalom-azonosítók). */
export function subscribeMyRegistrations(uid: string, cb: (sessionIds: Set<string>) => void): () => void {
  return onSnapshot(
    query(collection(db, 'live_registrations'), where('uid', '==', uid)),
    (snap) => cb(new Set(snap.docs.map((d) => String(d.get('sessionId') || '')))),
    () => cb(new Set()),
  );
}

const LIVE_ERRORS: Record<string, string> = {
  'functions/unauthenticated': 'A jelentkezéshez előbb jelentkezz be!',
  'functions/invalid-argument': 'Érvénytelen órakiválasztás.',
};

/** Stripe fizetőoldal a kiválasztott órákra; a böngésző átirányul. */
export async function startLiveCheckout(sessionIds: string[]): Promise<void> {
  const { getFunctions, httpsCallable } = await import('firebase/functions');
  const { default: app } = await import('@/lib/firebase');
  try {
    const call = httpsCallable<{ sessionIds: string[] }, { url: string; total: number }>(
      getFunctions(app, 'us-central1'),
      'createLiveClassCheckout',
    );
    const { data } = await call({ sessionIds });
    window.location.assign(data.url);
  } catch (err) {
    const e = err as { code?: string; message?: string };
    throw new Error((e?.code && LIVE_ERRORS[e.code]) || e?.message || 'Nem sikerült elindítani a fizetést. Próbáld újra később!');
  }
}

export interface LiveOrder {
  id: string;
  email: string;
  name: string;
  amount: number;
  sessionCount: number;
  status: string;
  invoiceId: string | null;
  invoiceError: string | null;
  confirmationSent: boolean;
  createdAt: Date | null;
}

/** Admin: a megrendelések (legújabb elöl). */
export function subscribeLiveOrders(cb: (rows: LiveOrder[]) => void): () => void {
  return onSnapshot(
    query(collection(db, 'live_orders'), orderBy('createdAt', 'desc')),
    (snap) =>
      cb(
        snap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            email: String(x.email || ''),
            name: String(x.name || ''),
            amount: Number(x.amount) || 0,
            sessionCount: Array.isArray(x.sessionIds) ? x.sessionIds.length : 0,
            status: String(x.status || ''),
            invoiceId: (x.invoiceId as string) || null,
            invoiceError: (x.invoiceError as string) || null,
            confirmationSent: !!x.confirmationSentAt,
            createdAt: x.createdAt instanceof Timestamp ? x.createdAt.toDate() : null,
          };
        }),
      ),
    () => cb([]),
  );
}

export interface MyLiveOrder {
  id: string;
  amount: number;
  sessionCount: number;
  invoiceId: string | null;
  invoiceUrl: string | null;
  paidAt: Date | null;
}

/** A diák saját, kifizetett megrendelései (számlalinkkel). */
export function subscribeMyOrders(uid: string, cb: (rows: MyLiveOrder[]) => void): () => void {
  return onSnapshot(
    query(collection(db, 'live_orders'), where('uid', '==', uid)),
    (snap) =>
      cb(
        snap.docs
          .filter((d) => d.get('status') === 'paid')
          .map((d) => {
            const x = d.data();
            return {
              id: d.id,
              amount: Number(x.amount) || 0,
              sessionCount: Array.isArray(x.sessionIds) ? x.sessionIds.length : 0,
              invoiceId: (x.invoiceId as string) || null,
              invoiceUrl: (x.invoiceUrl as string) || null,
              paidAt: x.paidAt instanceof Timestamp ? x.paidAt.toDate() : null,
            };
          })
          .sort((a, b) => (b.paidAt?.getTime() ?? 0) - (a.paidAt?.getTime() ?? 0)),
      ),
    () => cb([]),
  );
}

export type LiveNoticeKind = 'material' | 'cancelled' | 'custom';

/** Admin: levél a regisztráltaknak (sessionId nélkül: minden résztvevőnek). */
export async function sendLiveNotice(p: { kind: LiveNoticeKind; sessionId?: string; subject?: string; message?: string }): Promise<number> {
  const { getFunctions, httpsCallable } = await import('firebase/functions');
  const { default: app } = await import('@/lib/firebase');
  const call = httpsCallable<typeof p, { sent: number }>(getFunctions(app, 'us-central1'), 'adminSendLiveEmail');
  const { data } = await call(p);
  return data.sent;
}

/** Naptárfájl (.ics) a megadott órákról – a profilból letölthető. */
export function buildLiveIcs(sessions: Pick<LiveSession, 'id' | 'title' | 'startsAt' | 'durationMin'>[], meetLink: string | null): string {
  const d = (t: Date) => t.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const enc = new TextEncoder();
  const fold = (line: string) => {
    const out: string[] = [];
    let cur = '';
    for (const ch of line) {
      if (enc.encode(cur + ch).length > 73) {
        out.push(cur);
        cur = ' ' + ch;
      } else cur += ch;
    }
    out.push(cur);
    return out.join('\r\n');
  };
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DiakZona//Elo erettsegi orak//HU', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const s of sessions) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:live-${s.id}@diakzona.hu`,
      `DTSTAMP:${d(new Date())}`,
      `DTSTART:${d(s.startsAt)}`,
      `DTEND:${d(new Date(s.startsAt.getTime() + s.durationMin * 60_000))}`,
      `SUMMARY:${esc(`Érettségi felkészítő: ${s.title}`)}`,
      `DESCRIPTION:${esc(`DiákZóna élő érettségi felkészítő óra.${meetLink ? `\nCsatlakozás: ${meetLink}` : ''}`)}`,
      ...(meetLink ? [`LOCATION:${esc(meetLink)}`, `URL:${meetLink}`] : []),
      'BEGIN:VALARM',
      'TRIGGER:-PT30M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Érettségi felkészítő óra 30 perc múlva',
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

/** Admin: átjelentkezés – a regisztráció áttétele egy másik órára (a díj nem változik). */
export async function moveRegistration(reg: LiveRegistration, targetSessionId: string): Promise<void> {
  const batch = writeBatch(db);
  batch.set(doc(db, 'live_registrations', `${reg.uid}__${targetSessionId}`), {
    uid: reg.uid,
    sessionId: targetSessionId,
    name: reg.name,
    email: reg.email,
    source: `áthelyezve: ${reg.sessionId}`,
    createdAt: serverTimestamp(),
  });
  batch.delete(doc(db, 'live_registrations', reg.id));
  const part = doc(db, 'live_participants', reg.uid);
  batch.set(part, { sessionIds: arrayUnion(targetSessionId), updatedAt: serverTimestamp() }, { merge: true });
  batch.update(part, { sessionIds: arrayRemove(reg.sessionId) });
  await batch.commit();
}

/** Admin: regisztráció törlése (pl. visszatérítés után – a pénzt a Stripe felületén kell visszautalni). */
export async function removeRegistration(reg: LiveRegistration): Promise<void> {
  const part = doc(db, 'live_participants', reg.uid);
  const batch = writeBatch(db);
  batch.delete(doc(db, 'live_registrations', reg.id));
  batch.set(part, { sessionIds: arrayRemove(reg.sessionId), updatedAt: serverTimestamp() }, { merge: true });
  await batch.commit();
  // Ha nem maradt órája, a Meet-link olvasási joga is megszűnik.
  const left = await getDoc(part);
  if (left.exists() && (left.get('sessionIds') || []).length === 0) await deleteDoc(part);
}
