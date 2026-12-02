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

/**
 * Az 1. témakör (átdolgozott altémák) feladattípusai → altéma. A többi témakörnél a témakör első altémája a cél.
 * Kulcsszó a badge-ben (kisbetűvel) → altéma-id.
 */
const TOPIC1_SUBTOPIC: [RegExp, string][] = [
  [/ülésrend|sorrend.*kiválaszt/, 'a-comb-sorrend'],
  [/kombinatorika|színez|utak|útvonal|torony|tornyok/, 'a-comb-elemi'],
  [/biztos|lehetséges|lehetetlen|állítás|igaz|hamis/, 'a-logic-allitasok'],
  [/halmaz|venn/, 'a-logic-halmazok'],
  [/sorozat|gyöngysor|csempesor|szabály|minta/, 'a-logic-sorozatok'],
  [/ki-kicsoda|ki ért|sorba rendezés|logikai|helyezés|tipp/, 'a-logic-szoveges'],
];
for (const e of MOCK_EXAMS)
  for (const t of e.tasks)
    if (t.topic === 1 && !t.subtopic) t.subtopic = TOPIC1_SUBTOPIC.find(([rx]) => rx.test(t.badge.toLowerCase()))?.[1];

export const mockExamsFor = (t: ExamType) => MOCK_EXAMS.filter((e) => e.examType === t).sort((a, b) => a.index - b.index);
