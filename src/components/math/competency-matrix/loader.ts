// Évfolyamonkénti feladatlista betöltése (külön csomagokban) és a próbamérések összeállítása.
import { practiceTestId, practiceTestTitle, type CompetencyGrade } from './grades';

export interface CompetencyPracticeTest {
  id: string;
  title: string;
  grade: CompetencyGrade;
  tasks: any[];
}

export interface CompetencyGradeData {
  grade: CompetencyGrade;
  tasks: any[];
  practiceTests: CompetencyPracticeTest[];
}

const TASK_MODULES: Record<CompetencyGrade, () => Promise<{ COMPETENCY_TASKS: any[] }>> = {
  4: () => import('./consolidated_tasks_g4'),
  6: () => import('./consolidated_tasks_g6'),
  8: () => import('./consolidated_tasks_g8'),
};

const LEVEL_ORDER = ['T', 'A', 'K'];
const AREA_ORDER = ['M', 'H', 'A', 'S'];
const PRACTICE_TEST_COUNT = 10;

/**
 * Próbamérések a feladatbankból (az egykori generate_practice_tests.mjs szabálya):
 * a t. mérés minden cellából a t*3. és t*3+1. feladatot veszi (24 db), majd 7 további
 * feladatot (t*3+2.) forgó cellasorrendben. Csak a teljes (31 feladatos) mérések kerülnek be,
 * így a fejlesztés alatt álló évfolyamnál a mérések száma a feladatokkal együtt nő.
 */
export function buildPracticeTests(grade: CompetencyGrade, tasks: any[]): CompetencyPracticeTest[] {
  const byCell: Record<string, any[]> = {};
  for (const t of tasks) (byCell[`${t.contentArea}-${t.thinkingLevel}`] ??= []).push(t);
  const cellsOf = (level: string) => AREA_ORDER.map((a) => `${a}-${level}`);
  const extraOrder = LEVEL_ORDER.flatMap(cellsOf);

  const tests: CompetencyPracticeTest[] = [];
  for (let t = 0; t < PRACTICE_TEST_COUNT; t++) {
    const picked: any[] = [];
    for (const level of LEVEL_ORDER) {
      for (const cell of cellsOf(level)) picked.push(byCell[cell]?.[t * 3], byCell[cell]?.[t * 3 + 1]);
    }
    for (let i = 0; i < 7; i++) picked.push(byCell[extraOrder[(i + t * 7) % 12]]?.[t * 3 + 2]);
    if (picked.some((x) => !x)) continue;
    tests.push({ id: practiceTestId(grade, t + 1), title: practiceTestTitle(grade, t + 1), grade, tasks: picked });
  }
  return tests;
}

const cache = new Map<CompetencyGrade, Promise<CompetencyGradeData>>();

export function loadCompetencyGrade(grade: CompetencyGrade): Promise<CompetencyGradeData> {
  let p = cache.get(grade);
  if (!p) {
    p = TASK_MODULES[grade]()
      .then(({ COMPETENCY_TASKS }) => ({ grade, tasks: COMPETENCY_TASKS, practiceTests: buildPracticeTests(grade, COMPETENCY_TASKS) }))
      .catch((err) => {
        cache.delete(grade);
        throw err;
      });
    cache.set(grade, p);
  }
  return p;
}
