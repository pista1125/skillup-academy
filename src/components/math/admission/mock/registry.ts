import type { ExamType } from '../types';
import type { MockExam } from './types';

/**
 * Az összes próbafelvételi feladatsor: a `sets/*.tsx` fájlok minden MockExam-exportja automatikusan bekerül
 * (új feladatsorhoz elég a fájlt létrehozni). Ellenőrzés: src/test/admissionMock.test.ts.
 */
const modules = import.meta.glob<Record<string, unknown>>('./sets/*.tsx', { eager: true });

const isExam = (x: unknown): x is MockExam =>
  !!x && typeof x === 'object' && 'tasks' in x && 'examType' in x && Array.isArray((x as MockExam).tasks);

export const MOCK_EXAMS: MockExam[] = Object.values(modules)
  .flatMap((m) => Object.values(m))
  .filter(isExam)
  .sort((a, b) => a.id.localeCompare(b.id));

export const mockExamsFor = (t: ExamType) => MOCK_EXAMS.filter((e) => e.examType === t).sort((a, b) => a.index - b.index);
