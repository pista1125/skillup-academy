/**
 * Kincsvadászat – nyomok és kincs-generátor.
 *
 * A kincs egy rácspont. A nyomok a kincsre igaz állítások; a generátor úgy rendezi őket, hogy
 * mindegyik szűkítse a lehetséges pontok körét, és az utolsó után pontosan egy pont maradjon.
 */
import { createRng, pick, randInt } from '../../villamszamolas/engine/rng';
import type { Rng } from '../../villamszamolas/engine/types';

export interface Pt {
  x: number;
  y: number;
}

export interface Clue {
  id: string;
  text: string;
  test: (x: number, y: number) => boolean;
  /** Egyetlen pontot jelöl ki (csak utolsó nyomként jöhet). */
  pin?: boolean;
}

export interface Hunt {
  range: number;
  treasure: Pt;
  clues: Clue[];
}

export const KINCS_LEVELS = [5, 6, 7, 8, 9];

export const RANGE: Record<number, number> = { 5: 5, 6: 6, 7: 8, 8: 8, 9: 10 };

export const LEVEL_DESC: Record<number, string> = {
  5: 'Síknegyedek, tengelyek, koordináták összehasonlítása, páros/páratlan (−5…5).',
  6: 'Tengelyektől mért távolság, tükrözés a tengelyekre, rácslépések az origótól (−6…6).',
  7: 'Lineáris függvények (y = 2x − 3), eltolás vektorral, középpontos tükrözés (−8…8).',
  8: 'y = |x| + c, y = x² + c grafikonja, félsíkok (y > x + 1), forgatás 90°-kal (−8…8).',
  9: 'Körök (x² + y² = 25), távolság egy ponttól, szakaszfelező pont (−10…10).',
};

// ---------------------------------------------------------------------------
// Szöveg-segédek (magyar jelölés: A(2; −3))
// ---------------------------------------------------------------------------

export const n = (v: number) => (v < 0 ? `−${Math.abs(v)}` : String(v));
export const pt = (x: number, y: number) => `(${n(x)}; ${n(y)})`;
const ROMAN = ['', 'I.', 'II.', 'III.', 'IV.'];
const quadrant = (x: number, y: number) => (x > 0 && y > 0 ? 1 : x < 0 && y > 0 ? 2 : x < 0 && y < 0 ? 3 : x > 0 && y < 0 ? 4 : 0);
/** „+ 3”, „− 3”, vagy semmi (0). */
const plus = (c: number) => (c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`);
const linText = (m: number, b: number) => {
  const mt = m === 1 ? 'x' : m === -1 ? '−x' : m === 0.5 ? '1/2 x' : m === -0.5 ? '−1/2 x' : `${n(m)}x`;
  return `y = ${mt}${plus(b)}`;
};

// ---------------------------------------------------------------------------
// Nyomcsaládok (minLevel: ettől az évfolyamtól)
// ---------------------------------------------------------------------------

type Family = { minLevel: number; make: (r: Rng, t: Pt, R: number) => Clue[] };

const FAMILIES: Family[] = [
  // ---- 5. osztály ----
  {
    minLevel: 5,
    make: (_r, { x, y }) => {
      const q = quadrant(x, y);
      if (q) return [{ id: 'quad', text: `A kincs ${q === 1 ? 'az' : 'a'} ${ROMAN[q]} síknegyedben van.`, test: (a, b) => quadrant(a, b) === q }];
      if (y === 0) return [{ id: 'xaxis', text: 'A kincs az x tengelyen van.', test: (_a, b) => b === 0 }];
      return [{ id: 'yaxis', text: 'A kincs az y tengelyen van.', test: (a) => a === 0 }];
    },
  },
  {
    minLevel: 5,
    make: (_r, { x, y }) => [
      { id: 'parx', text: `Az x-koordinátája ${x % 2 === 0 ? 'páros' : 'páratlan'} szám.`, test: (a) => Math.abs(a % 2) === Math.abs(x % 2) },
      { id: 'pary', text: `Az y-koordinátája ${y % 2 === 0 ? 'páros' : 'páratlan'} szám.`, test: (_a, b) => Math.abs(b % 2) === Math.abs(y % 2) },
    ],
  },
  {
    minLevel: 5,
    make: (r, { x, y }, R) => {
      const out: Clue[] = [];
      const kx = randInt(r, -R + 1, R - 1);
      if (kx !== x) out.push(x > kx ? { id: `gtx${kx}`, text: `Az x-koordinátája nagyobb, mint ${n(kx)}.`, test: (a) => a > kx } : { id: `ltx${kx}`, text: `Az x-koordinátája kisebb, mint ${n(kx)}.`, test: (a) => a < kx });
      const ky = randInt(r, -R + 1, R - 1);
      if (ky !== y) out.push(y > ky ? { id: `gty${ky}`, text: `Az y-koordinátája nagyobb, mint ${n(ky)}.`, test: (_a, b) => b > ky } : { id: `lty${ky}`, text: `Az y-koordinátája kisebb, mint ${n(ky)}.`, test: (_a, b) => b < ky });
      return out;
    },
  },
  {
    minLevel: 5,
    make: (_r, { x, y }) => [
      { id: 'eqx', text: `Az x-koordinátája ${n(x)}.`, test: (a) => a === x },
      { id: 'eqy', text: `Az y-koordinátája ${n(y)}.`, test: (_a, b) => b === y },
    ],
  },
  // ---- 6. osztály ----
  {
    minLevel: 6,
    make: (_r, { x, y }) => {
      const out: Clue[] = [];
      if (x !== 0) out.push({ id: 'absx', text: `Az y tengelytől ${Math.abs(x)} egységre van.`, test: (a) => Math.abs(a) === Math.abs(x) });
      if (y !== 0) out.push({ id: 'absy', text: `Az x tengelytől ${Math.abs(y)} egységre van.`, test: (_a, b) => Math.abs(b) === Math.abs(y) });
      const m = Math.abs(x) + Math.abs(y);
      out.push({ id: 'manh', text: `Az origóból a rácsvonalakon haladva ${m} lépéssel érhető el (a legrövidebb úton).`, test: (a, b) => Math.abs(a) + Math.abs(b) === m });
      if (x === y) out.push({ id: 'xeqy', text: 'Az x- és az y-koordinátája egyenlő.', test: (a, b) => a === b });
      if (x === -y && x !== 0) out.push({ id: 'xneqy', text: 'Az x- és az y-koordinátája egymás ellentettje.', test: (a, b) => a === -b });
      return out;
    },
  },
  {
    minLevel: 6,
    make: (r, { x, y }) => {
      const k = pick(r, ['x', 'y']);
      return k === 'y'
        ? [{ id: 'refy', pin: true, text: `Az A${pt(-x, y)} pont y tengelyre vett tükörképe.`, test: (a, b) => a === x && b === y }]
        : [{ id: 'refx', pin: true, text: `A B${pt(x, -y)} pont x tengelyre vett tükörképe.`, test: (a, b) => a === x && b === y }];
    },
  },
  // ---- 7. osztály ----
  {
    minLevel: 7,
    make: (r, { x, y }, R) => {
      const out: Clue[] = [];
      for (const m of [pick(r, [1, -1, 2, -2, 3, -3]), ...(x % 2 === 0 ? [pick(r, [0.5, -0.5])] : [])]) {
        const b = y - m * x;
        if (Number.isInteger(b) && Math.abs(b) <= R + 2) out.push({ id: `lin${m}`, text: `Rajta van az ${linText(m, b)} egyenesen.`, test: (a, c) => c === m * a + b });
      }
      out.push({ id: 'sum', text: `A két koordinátája összege ${n(x + y)}.`, test: (a, b) => a + b === x + y });
      return out;
    },
  },
  {
    minLevel: 7,
    make: (r, { x, y }) => {
      const u = pick(r, [-3, -2, -1, 1, 2, 3]);
      const v = pick(r, [-3, -2, -1, 1, 2, 3]);
      return [
        { id: 'trans', pin: true, text: `Az A${pt(x - u, y - v)} pontot a v(${n(u)}; ${n(v)}) vektorral eltolva kapjuk.`, test: (a, b) => a === x && b === y },
        { id: 'refo', pin: true, text: `A C${pt(-x, -y)} pont origóra vett tükörképe (középpontos tükrözés).`, test: (a, b) => a === x && b === y },
      ];
    },
  },
  // ---- 8. osztály ----
  {
    minLevel: 8,
    make: (r, { x, y }, R) => {
      const out: Clue[] = [];
      const c1 = y - Math.abs(x);
      if (Math.abs(c1) <= R) out.push({ id: 'absf', text: `Rajta van az y = |x|${plus(c1)} függvény grafikonján.`, test: (a, b) => b === Math.abs(a) + c1 });
      const c2 = y - x * x;
      if (Math.abs(c2) <= R) out.push({ id: 'parab', text: `Rajta van az y = x²${plus(c2)} függvény grafikonján.`, test: (a, b) => b === a * a + c2 });
      const d = randInt(r, 1, 3);
      const c3 = y - x - d;
      out.push({ id: 'above', text: `Az y = x${plus(c3)} egyenes fölött van (y > x${plus(c3)}).`, test: (a, b) => b > a + c3 });
      const c4 = y + x + d;
      out.push({ id: 'below', text: `Az y = −x${plus(c4)} egyenes alatt van (y < −x${plus(c4)}).`, test: (a, b) => b < -a + c4 });
      return out;
    },
  },
  {
    minLevel: 8,
    make: (_r, { x, y }) => [
      { id: 'rot', pin: true, text: `A D${pt(y, -x)} pontot az origó körül +90°-kal (az óramutató járásával ellentétesen) elforgatva kapjuk.`, test: (a, b) => a === x && b === y },
    ],
  },
  // ---- 9. osztály ----
  {
    minLevel: 9,
    make: (r, { x, y }) => {
      const out: Clue[] = [];
      const s = x * x + y * y;
      const root = Math.sqrt(s);
      out.push(
        Number.isInteger(root)
          ? { id: 'circ', text: `Az origótól pontosan ${root} egységre van.`, test: (a, b) => a * a + b * b === s }
          : { id: 'circ', text: `Rajta van az x² + y² = ${s} körön.`, test: (a, b) => a * a + b * b === s },
      );
      const [u, v] = pick(r, [[3, 4], [4, 3], [0, 5], [5, 0], [-3, 4], [4, -3], [-4, -3], [6, 8]] as const);
      const P = { x: x - u, y: y - v };
      const dd = u * u + v * v;
      out.push({ id: 'dist', text: `A P${pt(P.x, P.y)} ponttól ${Math.sqrt(dd)} egységre van.`, test: (a, b) => (a - P.x) ** 2 + (b - P.y) ** 2 === dd });
      return out;
    },
  },
  {
    minLevel: 9,
    make: (r, { x, y }) => {
      const u = randInt(r, 1, 4);
      const v = randInt(r, -4, 4);
      return [{ id: 'mid', pin: true, text: `Az A${pt(x - u, y - v)} és a B${pt(x + u, y + v)} pont szakaszának felezőpontja.`, test: (a, b) => a === x && b === y }];
    },
  },
];

// ---------------------------------------------------------------------------
// Generátor
// ---------------------------------------------------------------------------

export function allPoints(R: number): Pt[] {
  const out: Pt[] = [];
  for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) out.push({ x, y });
  return out;
}

export const remaining = (points: Pt[], clues: Clue[]) => points.filter((p) => clues.every((c) => c.test(p.x, p.y)));

function shuffle<T>(r: Rng, a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function makeHunt(r: Rng, level: number): Hunt {
  const R = RANGE[level] ?? 5;
  const all = allPoints(R);
  const minClues = level >= 6 ? 3 : 2;
  for (let attempt = 0; attempt < 80; attempt++) {
    const t = { x: randInt(r, -R, R), y: randInt(r, -R, R) };
    if (t.x === 0 && t.y === 0) continue;
    // az adott évfolyam és az előző egy-két évfolyam nyomai (a legújabbak gyakrabban)
    const fams = FAMILIES.filter((f) => f.minLevel <= level && f.minLevel >= level - 2);
    const pool = shuffle(r, fams.flatMap((f) => f.make(r, t, R)).concat(fams.filter((f) => f.minLevel === level).flatMap((f) => f.make(r, t, R))));
    const seq: Clue[] = [];
    let cand = all;
    while (cand.length > 1 && seq.length < 6) {
      const opts = pool
        .filter((c) => !seq.some((s) => s.id === c.id))
        .map((c) => ({ c, left: cand.filter((p) => c.test(p.x, p.y)) }))
        .filter((o) => o.left.length < cand.length && o.left.length >= 1);
      if (opts.length === 0) break;
      const needMore = seq.length + 1 < minClues;
      const gradual = opts.filter((o) => !o.c.pin && o.left.length >= 2 && o.left.length <= Math.max(2, Math.floor(cand.length * 0.6)));
      const finishing = opts.filter((o) => o.left.length === 1);
      let chosen;
      if (!needMore && finishing.length && (cand.length <= 6 || gradual.length === 0)) chosen = pick(r, finishing);
      else if (gradual.length) chosen = pick(r, gradual);
      else if (!needMore && finishing.length) chosen = pick(r, finishing);
      else chosen = opts.filter((o) => !o.c.pin && o.left.length >= 2).sort((a, b) => a.left.length - b.left.length)[0];
      if (!chosen) break;
      seq.push(chosen.c);
      cand = chosen.left;
    }
    if (cand.length === 1 && seq.length >= minClues && cand[0].x === t.x && cand[0].y === t.y) {
      return { range: R, treasure: t, clues: seq };
    }
  }
  // tartalék: egyszerű, biztosan egyértelmű nyomok
  const t = { x: 2, y: 3 };
  return {
    range: R,
    treasure: t,
    clues: [
      { id: 'quad', text: 'A kincs az I. síknegyedben van.', test: (a, b) => a > 0 && b > 0 },
      { id: 'eqx', text: 'Az x-koordinátája 2.', test: (a) => a === 2 },
      { id: 'eqy', text: 'Az y-koordinátája 3.', test: (_a, b) => b === 3 },
    ],
  };
}

export function huntStream(seed: number, level: number): () => Hunt {
  const r = createRng(seed);
  return () => makeHunt(r, level);
}

// ---------------------------------------------------------------------------
// Pontozás
// ---------------------------------------------------------------------------

export const MAX_WRONG = 3;

/** 1 nyommal 10 pont, minden további nyom −2 (legalább 2), rossz tipp −3, segítség (7. o.-tól) −2. */
export function huntPoints(cluesShown: number, wrong: number, helped: boolean): number {
  const base = Math.max(2, 12 - 2 * cluesShown);
  return Math.max(0, base - 3 * wrong - (helped ? 2 : 0));
}

/** Az első felfedett nyom, amelynek a pont nem felel meg (a rossz tipp magyarázatához). */
export const failingClue = (clues: Clue[], p: Pt) => clues.find((c) => !c.test(p.x, p.y)) ?? null;
