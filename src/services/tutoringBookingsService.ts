import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where, Timestamp, type QuerySnapshot, type DocumentData } from 'firebase/firestore';
import { PERMANENT_MEET_LINK } from '@/services/bookingService';

/** Egy kifizetett magánóra-foglalás (tutoring_bookings, a stripeWebhook írja). */
export interface TutoringBooking {
  id: string;
  studentId: string | null;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  gradeLevel: string;
  topic: string;
  notes: string;
  /** yyyy-MM-dd */
  date: string;
  /** pl. "15:00 - 15:45" */
  timeSlot: string;
  start: Date | null;
  end: Date | null;
  meetLink: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  amount: number;
  invoiceId: string | null;
  invoiceUrl: string | null;
  createdAt: Date | null;
}

/** "2026-12-18" + "15:00 - 15:45" → kezdés és vége helyi idő szerint. */
export function bookingTimes(date: string, timeSlot: string): { start: Date | null; end: Date | null } {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || '');
  const t = /(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/.exec(timeSlot || '');
  if (!d || !t) return { start: null, end: null };
  const [y, mo, da] = [Number(d[1]), Number(d[2]) - 1, Number(d[3])];
  return {
    start: new Date(y, mo, da, Number(t[1]), Number(t[2])),
    end: new Date(y, mo, da, Number(t[3]), Number(t[4])),
  };
}

function toBooking(id: string, x: DocumentData): TutoringBooking {
  const { start, end } = bookingTimes(String(x.date || ''), String(x.timeSlot || ''));
  return {
    id,
    studentId: (x.studentId as string) || null,
    studentName: String(x.studentName || ''),
    studentEmail: String(x.studentEmail || ''),
    studentPhone: String(x.studentPhone || ''),
    gradeLevel: String(x.gradeLevel || ''),
    topic: String(x.topic || ''),
    notes: String(x.notes || ''),
    date: String(x.date || ''),
    timeSlot: String(x.timeSlot || ''),
    start,
    end,
    meetLink: String(x.meetLink || PERMANENT_MEET_LINK),
    status: x.status === 'cancelled' ? 'cancelled' : x.status === 'pending' ? 'pending' : 'confirmed',
    amount: Number(x.amount) || 0,
    invoiceId: (x.invoiceId as string) || null,
    invoiceUrl: (x.invoiceUrl as string) || null,
    createdAt: x.createdAt instanceof Timestamp ? x.createdAt.toDate() : null,
  };
}

const byStart = (a: TutoringBooking, b: TutoringBooking) => (a.start?.getTime() ?? 0) - (b.start?.getTime() ?? 0);

/**
 * A diák saját foglalásai: a bejelentkezve indított foglalások (studentId) és a fiókja e-mail-címére
 * szólók (bejelentkezés nélkül foglalt). A szabály mindkét lekérdezést engedi; a kettőt összefésüljük.
 */
export function subscribeMyTutoringBookings(
  uid: string,
  email: string | null,
  cb: (rows: TutoringBooking[]) => void,
): () => void {
  const parts = new Map<string, Map<string, TutoringBooking>>();
  const pending = email ? 2 : 1;
  const ready = new Set<string>();
  const emit = () => {
    if (ready.size < pending) return;
    const all = new Map<string, TutoringBooking>();
    parts.forEach((m) => m.forEach((b, id) => all.set(id, b)));
    cb([...all.values()].sort(byStart));
  };
  const listen = (key: string, q: ReturnType<typeof query>) =>
    onSnapshot(
      q,
      (snap: QuerySnapshot<DocumentData>) => {
        parts.set(key, new Map(snap.docs.map((d) => [d.id, toBooking(d.id, d.data())])));
        ready.add(key);
        emit();
      },
      (err) => {
        console.warn('tutoring bookings subscription failed:', key, err);
        parts.set(key, new Map());
        ready.add(key);
        emit();
      },
    );
  const unsubs = [listen('uid', query(collection(db, 'tutoring_bookings'), where('studentId', '==', uid)))];
  if (email) {
    unsubs.push(listen('email', query(collection(db, 'tutoring_bookings'), where('studentEmail', '==', email))));
  }
  return () => unsubs.forEach((u) => u());
}

/** Admin: az összes foglalás. */
export function subscribeAllTutoringBookings(cb: (rows: TutoringBooking[] | null) => void): () => void {
  return onSnapshot(
    collection(db, 'tutoring_bookings'),
    (snap) => cb(snap.docs.map((d) => toBooking(d.id, d.data())).sort(byStart)),
    (err) => {
      console.warn('admin tutoring bookings subscription failed:', err);
      cb([]);
    },
  );
}

const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

/** Naptárfájl egy foglaláshoz. */
export function buildTutoringIcs(b: TutoringBooking): string {
  if (!b.start || !b.end) return '';
  const esc = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DiakZona//Maganora//HU',
    'BEGIN:VEVENT',
    `UID:tutoring-${b.id}@diakzona.hu`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(b.start)}`,
    `DTEND:${icsDate(b.end)}`,
    `SUMMARY:${esc(`Matek magánóra – ${b.topic || 'Online korrepetálás'}`)}`,
    `DESCRIPTION:${esc(`Google Meet: ${b.meetLink}`)}`,
    `LOCATION:${esc(b.meetLink)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
