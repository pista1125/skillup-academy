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
  // A 6. osztályos mérésekre már vannak beküldések: ott az eredeti összeállítás marad.
  if (grade !== 6) {
    const balanced = buildBalancedPracticeTests(grade, tasks);
    if (balanced) return balanced;
  }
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

/**
 * Kiegyensúlyozott próbamérések (4. és 8. évfolyam). A szerkezet ugyanaz: cellánként 2 feladat,
 * továbbá 7 pluszfeladat forgó cellasorrendben (31 db). A cellák feladatai közül úgy választunk,
 * hogy a mérések összesített nehézsége közel azonos legyen, egy mérésen belül ne legyen két
 * azonos című feladat, és lehetőleg ne ismétlődjön ugyanaz az altéma. Determinisztikus: a
 * feladatbank változatlansága mellett minden betöltéskor ugyanazokat a méréseket adja.
 * Ha valamelyik cellában még kevés a feladat, null (ilyenkor az eredeti szabály dönt).
 */
function buildBalancedPracticeTests(grade: CompetencyGrade, tasks: any[]): CompetencyPracticeTest[] | null {
  const cells = LEVEL_ORDER.flatMap((l) => AREA_ORDER.map((a) => `${a}-${l}`));
  const byCell: Record<string, any[]> = {};
  for (const t of tasks) (byCell[`${t.contentArea}-${t.thinkingLevel}`] ??= []).push(t);

  // Helyek: slots[t] = a t. mérés celláinak sorrendje.
  const slots: string[][] = [];
  const demand: Record<string, number> = {};
  for (let t = 0; t < PRACTICE_TEST_COUNT; t++) {
    const row = cells.flatMap((c) => [c, c]);
    for (let i = 0; i < 7; i++) row.push(cells[(i + t * 7) % cells.length]);
    for (const c of row) demand[c] = (demand[c] ?? 0) + 1;
    slots.push(row);
  }
  if (cells.some((c) => (byCell[c]?.length ?? 0) < demand[c])) return null;

  const diff = (x: any) => Number(x?.difficulty) || 3;
  // Kezdés: cellánként a nehézség szerint rendezett feladatokból egyenletesen mintázunk,
  // majd kígyózó sorrendben osztjuk ki a mérések között. A többi feladat tartalék.
  const pick: any[][] = slots.map((row) => row.map(() => null));
  const spare: Record<string, any[]> = {};
  for (const c of cells) {
    const sorted = [...byCell[c]].sort((a, b) => diff(a) - diff(b) || String(a.id).localeCompare(String(b.id)));
    const n = demand[c];
    const chosenIdx = new Set<number>();
    for (let k = 0; k < n; k++) chosenIdx.add(Math.floor(((k + 0.5) * sorted.length) / n));
    const chosen = sorted.filter((_, i) => chosenIdx.has(i));
    spare[c] = sorted.filter((_, i) => !chosenIdx.has(i));
    const places: [number, number][] = [];
    slots.forEach((row, t) => row.forEach((cc, j) => cc === c && places.push([t, j])));
    // kígyózás: a helyeket körönként váltakozó mérés-sorrendben töltjük
    places.sort((p, q) => {
      const rp = slots[p[0]].slice(0, p[1]).filter((x) => x === c).length;
      const rq = slots[q[0]].slice(0, q[1]).filter((x) => x === c).length;
      if (rp !== rq) return rp - rq;
      return rp % 2 === 0 ? p[0] - q[0] : q[0] - p[0];
    });
    places.forEach(([t, j], k) => (pick[t][j] = chosen[k]));
  }

  const target = pick.reduce((s, row) => s + row.reduce((a, x) => a + diff(x), 0), 0) / PRACTICE_TEST_COUNT;
  // Feladatonként előre kiszámolt kulcsok: nehézség, cím, altéma (cella + tartalmi + gondolkodási alkód).
  const keyOf = new Map<any, { d: number; title: string; sub: string }>();
  for (const x of tasks) {
    keyOf.set(x, {
      d: diff(x),
      title: String(x.title ?? '').trim().toLowerCase(),
      sub: `${x.contentArea}-${x.thinkingLevel}|${x.contentSub}|${x.thinkingSub}`,
    });
  }
  const testCost = (row: any[]) => {
    let sum = 0;
    let clash = 0;
    for (let i = 0; i < row.length; i++) {
      const a = keyOf.get(row[i])!;
      sum += a.d;
      for (let j = 0; j < i; j++) {
        const b = keyOf.get(row[j])!;
        if (a.title === b.title) clash += 1000;
        if (a.sub === b.sub) clash += 5;
      }
    }
    return (sum - target) ** 2 + clash;
  };

  const cost = pick.map(testCost);
  for (let pass = 0; pass < 30; pass++) {
    let improved = false;
    for (let t1 = 0; t1 < PRACTICE_TEST_COUNT; t1++) {
      for (let j1 = 0; j1 < slots[t1].length; j1++) {
        const c = slots[t1][j1];
        for (let t2 = t1 + 1; t2 < PRACTICE_TEST_COUNT; t2++) {
          for (let j2 = 0; j2 < slots[t2].length; j2++) {
            if (slots[t2][j2] !== c || diff(pick[t1][j1]) === diff(pick[t2][j2])) continue;
            [pick[t1][j1], pick[t2][j2]] = [pick[t2][j2], pick[t1][j1]];
            const n1 = testCost(pick[t1]);
            const n2 = testCost(pick[t2]);
            if (n1 + n2 < cost[t1] + cost[t2] - 1e-9) {
              cost[t1] = n1;
              cost[t2] = n2;
              improved = true;
            } else [pick[t1][j1], pick[t2][j2]] = [pick[t2][j2], pick[t1][j1]];
          }
        }
        if (cost[t1] < 1) continue; // nehézségben rendben, ütközés nincs: nem kell tartalék
        const pool = spare[c];
        for (let k = 0; k < pool.length; k++) {
          [pick[t1][j1], pool[k]] = [pool[k], pick[t1][j1]];
          const n1 = testCost(pick[t1]);
          if (n1 < cost[t1] - 1e-9) {
            cost[t1] = n1;
            improved = true;
          } else [pick[t1][j1], pool[k]] = [pool[k], pick[t1][j1]];
        }
      }
    }
    if (!improved) break;
  }

  return pick.map((row, t) => ({
    id: practiceTestId(grade, t + 1),
    title: practiceTestTitle(grade, t + 1),
    grade,
    tasks: row,
  }));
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
