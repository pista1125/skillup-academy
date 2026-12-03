/**
 * Számkirakó – szintek és feladvány-generátor. Minden feladvány biztosan megoldható: a célt a
 * megoldó által elérhető értékek közül választjuk, lehetőleg néhány (2–12) különböző megoldással.
 */
import { createRng, pick, randInt } from '../../villamszamolas/engine/rng';
import type { Rng } from '../../villamszamolas/engine/types';
import { frac, fracEq, fracKey, fracNum, isInt, type Frac } from './expr';
import { solveAll, solutionsFor, type SolveRules } from './solver';

export interface LevelSpec extends SolveRules {
  level: number;
  desc: string;
  cards: (rng: Rng) => Frac[];
  targetMin: number;
  targetMax: number;
}

const ints = (rng: Rng, n: number, min: number, max: number) => Array.from({ length: n }, () => frac(randInt(rng, min, max)));

export const LEVELS: LevelSpec[] = [
  {
    level: 2,
    desc: '3 kártya (1–9), összeadás és kivonás, a cél legfeljebb 20. Nem kell minden kártyát felhasználni.',
    ops: ['+', '-'],
    mustUseAll: false,
    allowNegative: false,
    integerOnly: true,
    cards: (r) => ints(r, 3, 1, 9),
    targetMin: 5,
    targetMax: 20,
  },
  {
    level: 3,
    desc: '4 kártya (1–9), összeadás, kivonás, szorzás, a cél legfeljebb 100. Nem kell minden kártyát felhasználni.',
    ops: ['+', '-', '*'],
    mustUseAll: false,
    allowNegative: false,
    integerOnly: true,
    cards: (r) => ints(r, 4, 1, 9),
    targetMin: 12,
    targetMax: 100,
  },
  {
    level: 4,
    desc: '4 kártya (1–10), mind a négy alapművelet (maradék nélküli osztás) és zárójel. Nem kell minden kártyát felhasználni.',
    ops: ['+', '-', '*', '/'],
    mustUseAll: false,
    allowNegative: false,
    integerOnly: true,
    cards: (r) => ints(r, 4, 1, 10),
    targetMin: 15,
    targetMax: 100,
  },
  {
    level: 5,
    desc: '4 kártya (1–10), mind a négy alapművelet, és minden kártyát fel kell használni!',
    ops: ['+', '-', '*', '/'],
    mustUseAll: true,
    allowNegative: false,
    integerOnly: true,
    cards: (r) => ints(r, 4, 1, 10),
    targetMin: 10,
    targetMax: 150,
  },
  {
    level: 6,
    desc: '5 kártya, köztük egy „nagy” (25, 50 vagy 100); minden kártyát fel kell használni.',
    ops: ['+', '-', '*', '/'],
    mustUseAll: true,
    allowNegative: false,
    integerOnly: true,
    cards: (r) => [...ints(r, 4, 1, 10), frac(pick(r, [25, 50, 100]))],
    targetMin: 100,
    targetMax: 500,
  },
  {
    level: 7,
    desc: '4 kártya, köztük negatív szám; a részeredmény is lehet negatív. Minden kártyát fel kell használni.',
    ops: ['+', '-', '*', '/'],
    mustUseAll: true,
    allowNegative: true,
    integerOnly: true,
    cards: (r) => {
      const c = ints(r, 4, 1, 12);
      const k = randInt(r, 0, 3);
      c[k] = frac(-randInt(r, 1, 9));
      return c;
    },
    targetMin: -60,
    targetMax: 120,
  },
  {
    level: 8,
    desc: '4 kártya, köztük egy tört; a részeredmény is lehet tört vagy negatív. Minden kártyát fel kell használni.',
    ops: ['+', '-', '*', '/'],
    mustUseAll: true,
    allowNegative: true,
    integerOnly: false,
    cards: (r) => {
      const c = ints(r, 4, 1, 10);
      const [n, d] = pick(r, [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 2], [5, 2]] as const);
      c[randInt(r, 0, 3)] = frac(n, d);
      return c;
    },
    targetMin: 5,
    targetMax: 100,
  },
];

export const LEVEL_BY_N: Record<number, LevelSpec> = Object.fromEntries(LEVELS.map((l) => [l.level, l]));
export const KIRAKO_LEVELS = LEVELS.map((l) => l.level);

export interface Puzzle {
  cards: Frac[];
  target: Frac;
  /** A megoldó által talált különböző megoldások (legfeljebb 60), rövidebbek elöl. */
  solutions: string[];
}

/** Egy feladvány a megadott véletlenforrásból (determinisztikus). */
export function makePuzzle(rng: Rng, level: number): Puzzle {
  const spec = LEVEL_BY_N[level] ?? LEVEL_BY_N[5];
  let fallback: Puzzle | null = null;
  for (let tries = 0; tries < 40; tries++) {
    const cards = spec.cards(rng);
    const reach = solveAll(cards, spec);
    const options: { target: Frac; count: number }[] = [];
    for (const e of reach.values()) {
      const v = e.value;
      if (!isInt(v) || v.n < spec.targetMin || v.n > spec.targetMax) continue;
      if (cards.some((c) => fracEq(c, v))) continue;
      options.push({ target: v, count: e.solutions.size });
    }
    if (options.length === 0) continue;
    const nice = options.filter((o) => o.count >= 2 && o.count <= 12);
    const chosen = pick(rng, nice.length ? nice : options);
    const p: Puzzle = { cards, target: chosen.target, solutions: solutionsFor(reach, chosen.target) };
    if (nice.length) return p;
    fallback ??= p;
  }
  // nagyon valószínűtlen; a legutóbbi megoldható feladvány
  if (fallback) return fallback;
  return { cards: [frac(2), frac(3), frac(4)], target: frac(9), solutions: ['2 + 3 + 4'] };
}

/** Feladványsor egy kör számára (ugyanaz a seed → ugyanazok a feladványok). */
export function puzzleStream(seed: number, level: number): () => Puzzle {
  const rng = createRng(seed);
  return () => makePuzzle(rng, level);
}

/** Részpont, ha nem lett pontos megoldás: a legközelebbi kirakott érték távolsága alapján. */
export function nearPoints(best: number | null, target: Frac): number {
  if (best === null) return 0;
  const diff = Math.abs(best - fracNum(target));
  if (diff === 0) return 10;
  if (diff <= 1) return 5;
  if (diff <= 3) return 3;
  if (diff <= 6) return 1;
  return 0;
}

export const POINTS_FIRST = 10;
export const POINTS_EXTRA = 5;
export const MAX_EXTRA = 2;

export { fracKey };
