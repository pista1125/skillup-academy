import { addDoc, collection, deleteDoc, doc, onSnapshot, query, where, type Unsubscribe } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { QuizProgressRecord } from '@/services/quizProgressService';
import type { ExamType } from '@/components/math/admission/types';
import { quizKey, type QuizLevel, type QuizRecord } from '@/components/math/admission/progress/admissionProgress';
import type { ExamAttempt } from '@/components/math/admission/archive/examResults';

/**
 * Tanári feladatkiosztás: a tanár az osztályának (vagy kiválasztott diákjainak) kioszt egy vagy több elemet
 * – évfolyamos leckét vagy felvételi kvízt / próbafelvételit / OH-feladatsort –, elvárt eredménnyel és határidővel.
 * A teljesítést NEM tároljuk: a diák már elmentett eredményeiből számoljuk (quiz_progress.lessonKey,
 * admission_progress, admission_exam_attempts). A kiosztás előtt elért eredmény is számít.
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
  | { kind: 'mock' | 'oh'; examType: ExamType; examKey: string; title: string; minPoints?: number };

export interface Assignment {
  id: string;
  teacherId: string;
  teacherName: string;
  classId: string;
  className: string;
  studentIds: string[];
  items: AssignmentItem[];
  message?: string;
  /** ISO dátum (nap vége) */
  dueAt?: string;
  createdAt: string;
}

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
  attempts: ExamAttempt[];
}

export type ItemStatus = { state: 'done' | 'below' | 'todo'; /** pl. „85%” vagy „32/50” */ result?: string };

export function itemStatus(item: AssignmentItem, r: StudentResults): ItemStatus {
  switch (item.kind) {
    case 'lesson': {
      const recs = r.quizProgress.filter((q) => q.lessonKey === item.lessonKey);
      if (recs.length === 0) return { state: 'todo' };
      const best = Math.max(...recs.map((q) => q.bestScore ?? 0));
      return { state: best >= (item.minPct ?? 0) ? 'done' : 'below', result: `${best}%` };
    }
    case 'admission-quiz': {
      const rec = r.admission[quizKey(item.subtopicId, item.examType, item.level)];
      if (!rec) return { state: 'todo' };
      return { state: rec.best >= (item.minPct ?? 0) ? 'done' : 'below', result: `${rec.best}%` };
    }
    case 'mock':
    case 'oh': {
      const mine = r.attempts.filter((a) => a.examKey === item.examKey);
      if (mine.length === 0) return { state: 'todo' };
      const best = Math.max(...mine.map((a) => a.total));
      return { state: best >= (item.minPoints ?? 0) ? 'done' : 'below', result: `${best}/50` };
    }
  }
}

/** Egy diák egész kiosztásra: kész, ha minden eleme kész. */
export function assignmentStatus(a: Assignment, r: StudentResults): { done: number; total: number; state: 'done' | 'progress' | 'todo' } {
  const st = a.items.map((it) => itemStatus(it, r).state);
  const done = st.filter((s) => s === 'done').length;
  return { done, total: st.length, state: done === st.length ? 'done' : st.some((s) => s !== 'todo') ? 'progress' : 'todo' };
}

export const isOverdue = (a: Assignment) => !!a.dueAt && a.dueAt < new Date().toISOString();

/** Hova vigyen a diák „Megnyitás” gombja. */
export function itemLink(item: AssignmentItem): string {
  switch (item.kind) {
    case 'lesson':
      return item.path;
    case 'admission-quiz':
      return `/felveteli?ful=quiz&szint=${item.examType}&altema=${encodeURIComponent(item.subtopicId)}`;
    case 'mock':
      return `/felveteli?ful=mock&szint=${item.examType}`;
    case 'oh':
      return `/felveteli?ful=papers&szint=${item.examType}`;
  }
}

export function itemRequirement(item: AssignmentItem): string {
  switch (item.kind) {
    case 'mock':
    case 'oh':
      return item.minPoints ? `legalább ${item.minPoints} pont` : 'megírni és kijavítani';
    default:
      return item.minPct ? `legalább ${item.minPct}%` : 'kitölteni';
  }
}
