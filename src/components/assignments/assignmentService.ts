import { addDoc, collection, deleteDoc, doc, onSnapshot, query, where, type Unsubscribe } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { QuizProgressRecord } from '@/services/quizProgressService';
import type { ExamType } from '@/components/math/admission/types';
import { quizKey, type QuizLevel, type QuizRecord } from '@/components/math/admission/progress/admissionProgress';
import type { ExamAttempt } from '@/components/math/admission/archive/examResults';
import { gradQuizKey } from '@/components/math/graduation/progress/graduationProgress';
import type { GradLevel } from '@/components/math/graduation/types';
import { gameOf, type SpeedMathResultDoc } from '@/services/speedMathService';
import { GAME_META, parseLevel } from '@/components/math/games/shared/gameMeta';

/**
 * Tanári feladatkiosztás: a tanár az osztályának (vagy kiválasztott diákjainak) kioszt egy vagy több elemet
 * – évfolyamos leckét, felvételi kvízt / próbafelvételit / OH-feladatsort, érettségi kvízt vagy játékot –, elvárt eredménnyel
 * és határidővel. A teljesítést NEM tároljuk: a diák már elmentett eredményeiből számoljuk (quiz_progress.lessonKey,
 * admission_progress, admission_exam_attempts, graduation_progress). A kiosztás előtt elért eredmény is számít.
 */
export type AssignmentItem =
  | {
      kind: 'lesson';
      /** „5-osztaly/<témakör>/<alszekció>” – a quiz_progress.lessonKey-vel egyezik */
      lessonKey: string;
      path: string;
      title: string;
      subtitle?: string;
      /** elvárt legjobb kvízeredmény %-ban (ha nincs: elég kitölteni) */
      minPct?: number;
    }
  | { kind: 'admission-quiz'; examType: ExamType; subtopicId: string; level: QuizLevel; title: string; minPct?: number }
  /** Érettségi gyakorló kvíz: altéma × szint (közép/emelt) × nehézség (1 könnyű, 2 közepes, 3 érettségi szint). */
  | { kind: 'graduation-quiz'; gradLevel: GradLevel; subtopicId: string; level: QuizLevel; title: string; minPct?: number }
  | { kind: 'mock' | 'oh'; examType: ExamType; examKey: string; title: string; minPoints?: number }
  /** Játék (Számkirakó, Számegyenes-futam, Kincsvadászat) egy adott szinten; cél: ennyi pont egy körben. */
  | { kind: 'game'; game: 'kirako' | 'szamegyenes' | 'kincs'; level: number; title: string; minScore?: number };

/** Ismétlődő feladat: hetente / kéthetente, megadott számú alkalommal (az első időszak a kiosztás napján indul). */
export interface Recurrence {
  everyDays: 7 | 14;
  occurrences: number;
}

export interface Assignment {
  id: string;
  teacherId: string;
  teacherName: string;
  classId: string;
  className: string;
  studentIds: string[];
  items: AssignmentItem[];
  message?: string;
  /** ISO dátum (nap vége); ismétlődő feladatnál nincs, ott az aktuális időszak vége a határidő */
  dueAt?: string;
  recurrence?: Recurrence;
  createdAt: string;
}

// ─────────────────────────────────────────────────────────────
// Ismétlődés: időszakok
// ─────────────────────────────────────────────────────────────

export interface Period {
  /** 0-tól */
  index: number;
  total: number;
  from: string;
  to: string;
  /** az utolsó időszak is lejárt */
  ended: boolean;
}

const DAY = 24 * 3600 * 1000;

export function currentPeriod(a: Pick<Assignment, 'recurrence' | 'createdAt'>, now = Date.now()): Period | null {
  if (!a.recurrence) return null;
  const d = new Date(a.createdAt);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const len = a.recurrence.everyDays * DAY;
  const raw = Math.floor((now - start) / len);
  const index = Math.max(0, Math.min(a.recurrence.occurrences - 1, raw));
  const from = start + index * len;
  return { index, total: a.recurrence.occurrences, from: new Date(from).toISOString(), to: new Date(from + len).toISOString(), ended: raw >= a.recurrence.occurrences };
}

/** Az i. időszak ablaka (táblázathoz). */
export function periodAt(a: Pick<Assignment, 'recurrence' | 'createdAt'>, index: number): { from: string; to: string } | null {
  if (!a.recurrence) return null;
  const d = new Date(a.createdAt);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() + index * a.recurrence.everyDays * DAY;
  return { from: new Date(start).toISOString(), to: new Date(start + a.recurrence.everyDays * DAY).toISOString() };
}

/** A határidő: ismétlődőnél az aktuális időszak vége. */
export const effectiveDue = (a: Assignment): string | undefined => {
  const p = currentPeriod(a);
  return p ? new Date(new Date(p.to).getTime() - 1000).toISOString() : a.dueAt;
};

/** Helyi feljegyzésekhez (látta / kész): ismétlődőnél időszakonként külön. */
export const periodKey = (a: Assignment) => {
  const p = currentPeriod(a);
  return p ? `${a.id}#${p.index}` : a.id;
};

export const recurrenceLabel = (a: Assignment) => {
  const p = currentPeriod(a);
  if (!p || !a.recurrence) return null;
  return `${a.recurrence.everyDays === 7 ? 'Heti' : 'Kétheti'} feladat – ${p.index + 1}/${p.total}. alkalom${p.ended ? ' (lezárult)' : ''}`;
};

const COLLECTION = 'assignments';

export async function createAssignment(a: Omit<Assignment, 'id' | 'createdAt'>): Promise<string> {
  const clean = JSON.parse(JSON.stringify({ ...a, createdAt: new Date().toISOString() })); // undefined mezők nélkül
  const ref = await addDoc(collection(db, COLLECTION), clean);
  return ref.id;
}

export const deleteAssignment = (id: string) => deleteDoc(doc(db, COLLECTION, id));

const byDue = (a: Assignment, b: Assignment) => (a.dueAt ?? '9999').localeCompare(b.dueAt ?? '9999') || b.createdAt.localeCompare(a.createdAt);

export function subscribeClassAssignments(teacherId: string, classId: string, cb: (list: Assignment[]) => void, onError?: (e: Error) => void): Unsubscribe {
  return onSnapshot(
    query(collection(db, COLLECTION), where('teacherId', '==', teacherId), where('classId', '==', classId)),
    (snap) => cb(snap.docs.map((d) => ({ ...(d.data() as Omit<Assignment, 'id'>), id: d.id })).sort(byDue)),
    (e) => onError?.(e),
  );
}

export function subscribeStudentAssignments(uid: string, cb: (list: Assignment[]) => void, onError?: (e: Error) => void): Unsubscribe {
  return onSnapshot(
    query(collection(db, COLLECTION), where('studentIds', 'array-contains', uid)),
    (snap) => cb(snap.docs.map((d) => ({ ...(d.data() as Omit<Assignment, 'id'>), id: d.id })).sort(byDue)),
    (e) => onError?.(e),
  );
}

// ─────────────────────────────────────────────────────────────
// Teljesítés
// ─────────────────────────────────────────────────────────────

export interface StudentResults {
  quizProgress: QuizProgressRecord[];
  admission: Record<string, QuizRecord>;
  /** Érettségi kvízek (graduation_progress) – ha hiányzik: nincs eredmény. */
  graduation?: Record<string, QuizRecord>;
  attempts: ExamAttempt[];
  /** Játék-eredmények (speedmath_results) – csak ha van kiosztott játék. */
  games?: SpeedMathResultDoc[];
}

export type ItemStatus = { state: 'done' | 'below' | 'todo'; /** pl. „85%” vagy „32/50” */ result?: string };

type Window = { from: string; to: string } | null | undefined;
const inWin = (iso: string | undefined, w: Window) => !w || (!!iso && iso >= w.from && iso < w.to);

/** Egy elem állapota. Időablakkal (ismétlődő feladat) csak az abban elért eredmények számítanak. */
export function itemStatus(item: AssignmentItem, r: StudentResults, w?: Window): ItemStatus {
  switch (item.kind) {
    case 'lesson': {
      const recs = r.quizProgress.filter((q) => q.lessonKey === item.lessonKey);
      const scores = w
        ? recs.flatMap((q) =>
            (q.history && q.history.length > 0 ? q.history.map((h) => ({ d: h.date, s: h.score })) : [{ d: q.lastCompletedAt, s: q.lastScore }]).filter((x) => inWin(x.d, w)).map((x) => x.s),
          )
        : recs.map((q) => q.bestScore ?? 0);
      if (scores.length === 0) return { state: 'todo' };
      const best = Math.max(...scores);
      return { state: best >= (item.minPct ?? 0) ? 'done' : 'below', result: `${best}%` };
    }
    case 'admission-quiz': {
      const rec = r.admission[quizKey(item.subtopicId, item.examType, item.level)];
      if (!rec || !inWin(rec.lastAt, w)) return { state: 'todo' };
      // Ablakban: ha az első próbálkozás is az ablakba esik, a legjobb számít; különben csak az utolsó ismert.
      const best = !w || inWin(rec.firstAt, w) ? rec.best : rec.last;
      return { state: best >= (item.minPct ?? 0) ? 'done' : 'below', result: `${best}%` };
    }
    case 'graduation-quiz': {
      const rec = r.graduation?.[gradQuizKey(item.subtopicId, item.gradLevel, item.level)];
      if (!rec || !inWin(rec.lastAt, w)) return { state: 'todo' };
      const best = !w || inWin(rec.firstAt, w) ? rec.best : rec.last;
      return { state: best >= (item.minPct ?? 0) ? 'done' : 'below', result: `${best}%` };
    }
    case 'mock':
    case 'oh': {
      const mine = r.attempts.filter((a) => a.examKey === item.examKey && inWin(a.finishedAt, w));
      if (mine.length === 0) return { state: 'todo' };
      const best = Math.max(...mine.map((a) => a.total));
      return { state: best >= (item.minPoints ?? 0) ? 'done' : 'below', result: `${best}/50` };
    }
    case 'game': {
      const mine = (r.games ?? []).filter(
        (g) => gameOf(g) === item.game && parseLevel(g.typeIds, 0) === item.level && inWin(new Date(g.createdAtMs).toISOString(), w),
      );
      if (mine.length === 0) return { state: 'todo' };
      const best = Math.max(...mine.map((g) => g.score));
      return { state: best >= (item.minScore ?? 0) ? 'done' : 'below', result: `${best} pont` };
    }
  }
}

/** Az aktuális időszak ablaka (nem ismétlődőnél nincs: minden eredmény számít). */
export const windowOf = (a: Assignment): Window => {
  const p = currentPeriod(a);
  return p ? { from: p.from, to: p.to } : null;
};

/** Egy diák egész kiosztásra: kész, ha minden eleme kész. */
export function assignmentStatus(a: Assignment, r: StudentResults, w: Window = windowOf(a)): { done: number; total: number; state: 'done' | 'progress' | 'todo' } {
  const st = a.items.map((it) => itemStatus(it, r, w).state);
  const done = st.filter((s) => s === 'done').length;
  return { done, total: st.length, state: done === st.length ? 'done' : st.some((s) => s !== 'todo') ? 'progress' : 'todo' };
}

export const isOverdue = (a: Assignment) => {
  const d = effectiveDue(a);
  return !!d && d < new Date().toISOString();
};

/** Hova vigyen a diák „Megnyitás” gombja. */
export function itemLink(item: AssignmentItem): string {
  switch (item.kind) {
    case 'lesson':
      return item.path;
    case 'admission-quiz':
      return `/felveteli?ful=quiz&szint=${item.examType}&altema=${encodeURIComponent(item.subtopicId)}`;
    case 'graduation-quiz':
      return `/erettsegi?ful=quiz&szint=${item.gradLevel}&altema=${encodeURIComponent(item.subtopicId)}`;
    case 'mock':
      return `/felveteli?ful=mock&szint=${item.examType}`;
    case 'oh':
      return `/felveteli?ful=papers&szint=${item.examType}`;
    case 'game':
      return GAME_META[item.game].path;
  }
}

export function itemRequirement(item: AssignmentItem): string {
  switch (item.kind) {
    case 'mock':
    case 'oh':
      return item.minPoints ? `legalább ${item.minPoints} pont` : 'megírni és kijavítani';
    case 'game':
      return item.minScore ? `legalább ${item.minScore} pont egy körben` : 'egy kört lejátszani';
    default:
      return item.minPct ? `legalább ${item.minPct}%` : 'kitölteni';
  }
}

// ─────────────────────────────────────────────────────────────
// Sablonok (tanáronként): elmentett feladatlisták
// ─────────────────────────────────────────────────────────────

export interface AssignmentTemplate {
  id: string;
  teacherId: string;
  name: string;
  items: AssignmentItem[];
  recurrence?: Recurrence;
  createdAt: string;
}

const TEMPLATES = 'assignment_templates';

export async function saveTemplate(t: Omit<AssignmentTemplate, 'id' | 'createdAt'>): Promise<void> {
  await addDoc(collection(db, TEMPLATES), JSON.parse(JSON.stringify({ ...t, createdAt: new Date().toISOString() })));
}

export const deleteTemplate = (id: string) => deleteDoc(doc(db, TEMPLATES, id));

export function subscribeTemplates(teacherId: string, cb: (l: AssignmentTemplate[]) => void): Unsubscribe {
  return onSnapshot(
    query(collection(db, TEMPLATES), where('teacherId', '==', teacherId)),
    (snap) => cb(snap.docs.map((d) => ({ ...(d.data() as Omit<AssignmentTemplate, 'id'>), id: d.id })).sort((a, b) => a.name.localeCompare(b.name, 'hu'))),
    () => cb([]),
  );
}

/** Előre kitöltött új feladat (pl. a gyenge pontokból). */
export interface AssignmentDraft {
  items: AssignmentItem[];
  studentIds?: string[];
  message?: string;
}
