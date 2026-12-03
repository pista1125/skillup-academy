/**
 * Számegyenes-futam – feladatok, pontozás, beírt szám értelmezése.
 *
 * Két feladatfajta: „place” (a diák elhelyezi a számot a szakaszon) és „read” (a jelölt pont
 * értékét becsüli meg). A pontszám a szakasz hosszához mért eltérésből jön: 1%-on belül 10 pont,
 * 15%-nál már 0.
 */
import { createRng, pick, randInt } from '../../villamszamolas/engine/rng';
import type { Rng } from '../../villamszamolas/engine/types';

export interface NLItem {
  kind: 'place' | 'read';
  value: number;
  /** A szám megjelenítése (törtek „a/b” alakban – a MathText emeletesen rajzolja). */
  label: string;
  min: number;
  max: number;
  minLabel: string;
  maxLabel: string;
  /** Egyenlő részek száma a beosztáshoz (0 = nincs beosztás). */
  ticks: number;
  /** Minden osztáspont fel van-e címkézve (alsóbb szinteken). */
  labelTicks: boolean;
}

export const SZE_LEVELS = [2, 3, 4, 5, 6, 7, 8];

export const LEVEL_DESC: Record<number, string> = {
  2: 'Egész számok 0–20 és 0–100 között.',
  3: 'Egész számok 1000-ig, eltolt szakaszokon is (pl. 300–400).',
  4: 'Egészek 10 000-ig, egyszerű törtek (1/2, 1/4, 3/4, 1/3) 0 és 1, 0 és 2 között.',
  5: 'Tizedes törtek, törtek és vegyes számok, szűk szakaszokon is (pl. 2,4–2,6).',
  6: 'Negatív egész számok, negatív törtek és tizedes törtek.',
  7: 'Racionális számok −1 és 1 között, törtek összege (pl. 3/4 + 1/3).',
  8: 'Négyzetgyökök becslése (√50) és normálalak (3,2·10⁴).',
};

// ---------------------------------------------------------------------------
// Formázás
// ---------------------------------------------------------------------------

/** Tizedes vessző, felesleges nullák nélkül; negatívnál „−”. */
export function fmtNum(x: number, maxDec = 3): string {
  const r = Number(x.toFixed(maxDec));
  const s = Math.abs(r).toLocaleString('hu-HU', { maximumFractionDigits: maxDec, useGrouping: Math.abs(r) >= 10000 }).replace(/ /g, ' ');
  return (r < 0 ? '−' : '') + s;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a) || 1);

/** Egyszerűsített tört („6/8” → „3/4”, „4/2” → „2”). */
function fracLabel(n: number, d: number): string {
  const g = gcd(Math.abs(n), d);
  const [a, b] = [n / g, d / g];
  return b === 1 ? fmtNum(a) : `${a < 0 ? '−' : ''}${Math.abs(a)}/${b}`;
}

function mixedLabel(n: number, d: number): string {
  const g = gcd(Math.abs(n), d);
  n /= g;
  d /= g;
  const sign = n < 0 ? '−' : '';
  const a = Math.abs(n);
  const whole = Math.floor(a / d);
  const rest = a % d;
  if (rest === 0) return `${sign}${whole}`;
  return whole ? `${sign}${whole} ${rest}/${d}` : `${sign}${rest}/${d}`;
}

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = (k: number) => String(k).split('').map((c) => SUP[c]).join('');

// ---------------------------------------------------------------------------
// Generátorok szintenként
// ---------------------------------------------------------------------------

type Gen = (r: Rng) => Omit<NLItem, 'kind'>;

const seg = (min: number, max: number, ticks: number, labelTicks = false, fmt: (x: number) => string = (x) => fmtNum(x)) => ({
  min,
  max,
  minLabel: fmt(min),
  maxLabel: fmt(max),
  ticks,
  labelTicks,
});

/** Véletlen egész a szakasz belsejéből (a végpontoktól legalább 2%-ra). */
const innerInt = (r: Rng, min: number, max: number) => {
  const pad = Math.max(1, Math.round((max - min) * 0.02));
  return randInt(r, min + pad, max - pad);
};

const GENS: Record<number, Gen[]> = {
  2: [
    (r) => ({ ...seg(0, 20, 20, false), ...num(innerInt(r, 0, 20)) }),
    (r) => ({ ...seg(0, 100, 10, true), ...num(innerInt(r, 0, 100)) }),
  ],
  3: [
    (r) => ({ ...seg(0, 1000, 10, true), ...num(innerInt(r, 0, 1000)) }),
    (r) => {
      const a = randInt(r, 1, 8) * 100;
      return { ...seg(a, a + 100, 10, false), ...num(innerInt(r, a, a + 100)) };
    },
    (r) => ({ ...seg(0, 100, 10, false), ...num(innerInt(r, 0, 100)) }),
  ],
  4: [
    (r) => ({ ...seg(0, 10000, 10, false), ...num(innerInt(r, 1, 99) * 100) }),
    (r) => {
      const [n, d] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 5], [4, 5]] as const);
      return { ...seg(0, 1, 0), value: n / d, label: fracLabel(n, d) };
    },
    (r) => {
      const [n, d] = pick(r, [[3, 2], [5, 4], [7, 4], [1, 4], [4, 3], [5, 3]] as const);
      return { ...seg(0, 2, 2), value: n / d, label: fracLabel(n, d) };
    },
  ],
  5: [
    (r) => {
      const v = randInt(r, 1, 49) / 10;
      return { ...seg(0, 5, 5, true), value: v, label: fmtNum(v) };
    },
    (r) => {
      const base = randInt(r, 1, 8) + randInt(r, 0, 8) / 10;
      const v = base + randInt(r, 1, 9) / 100;
      return { ...seg(base, base + 0.1, 0), value: v, label: fmtNum(v, 2) };
    },
    (r) => {
      const d = pick(r, [3, 4, 5, 6, 8]);
      const n = randInt(r, 1, 3 * d - 1);
      return { ...seg(0, 3, 3, true), value: n / d, label: mixedLabel(n, d) };
    },
  ],
  6: [
    (r) => {
      const v = innerInt(r, -20, 20) || 7;
      return { ...seg(-20, 20, 8, false), value: v, label: fmtNum(v) };
    },
    (r) => {
      const v = -randInt(r, 1, 29) / 10;
      return { ...seg(-3, 3, 6, true), value: v, label: fmtNum(v) };
    },
    (r) => {
      const d = pick(r, [2, 3, 4, 5]);
      const n = -randInt(r, 1, 2 * d - 1);
      return { ...seg(-2, 2, 4, true), value: n / d, label: mixedLabel(n, d) };
    },
  ],
  7: [
    (r) => {
      const d = pick(r, [3, 4, 5, 6, 8, 10]);
      let n = randInt(r, -d + 1, d - 1);
      if (n === 0) n = 1;
      return { ...seg(-1, 1, 0), value: n / d, label: fracLabel(n, d) };
    },
    (r) => {
      const v = randInt(r, -29, 19) / 10 || 0.5;
      return { ...seg(-3, 2, 0), value: v, label: fmtNum(v) };
    },
    (r) => {
      const [a, b, c, d] = pick(r, [[3, 4, 1, 3], [1, 2, 1, 3], [2, 5, 1, 2], [1, 4, 1, 6], [3, 4, -1, 2], [1, 3, -5, 6]] as const);
      const v = a / b + c / d;
      return { ...seg(-1, 2, 3, true), value: v, label: `${a}/${b} ${c < 0 ? '−' : '+'} ${Math.abs(c)}/${d}` };
    },
  ],
  8: [
    (r) => {
      let n = randInt(r, 2, 99);
      if (Number.isInteger(Math.sqrt(n))) n += 1;
      return { ...seg(0, 10, 10, true), value: Math.sqrt(n), label: `√${n}` };
    },
    (r) => {
      const k = randInt(r, 3, 6);
      const m = randInt(r, 11, 99) / 10;
      const max = 10 ** (k + 1);
      return { ...seg(0, max, 10, false, (x) => (x === 0 ? '0' : `10${sup(k + 1)}`)), value: m * 10 ** k, label: `${fmtNum(m, 1)}·10${sup(k)}` };
    },
    (r) => {
      const v = randInt(r, -95, 95) / 100 || 0.25;
      return { ...seg(-1, 1, 0), value: v, label: fmtNum(v, 2) };
    },
  ],
};

function num(v: number) {
  return { value: v, label: fmtNum(v) };
}

/** Feladatsor (ugyanaz a seed → ugyanazok a feladatok). `placeOnly`: csak elhelyezés (közös tippelés). */
export function itemStream(seed: number, level: number, placeOnly = false): () => NLItem {
  const rng = createRng(seed);
  const gens = GENS[level] ?? GENS[5];
  return () => {
    const base = pick(rng, gens)(rng);
    const kind = placeOnly || rng() < 0.7 ? 'place' : 'read';
    return { ...base, kind };
  };
}

// ---------------------------------------------------------------------------
// Pontozás és beírt szám
// ---------------------------------------------------------------------------

/** Eltérés a szakasz hosszához mérve (0–1). */
export const relError = (item: NLItem, answer: number) => Math.abs(answer - item.value) / (item.max - item.min);

export function pointsFor(err: number): number {
  if (err <= 0.01) return 10;
  return Math.max(0, Math.round(10 * (1 - (err - 0.01) / 0.14)));
}

/** Jónak számít, ha a szakasz 3%-án belül van. */
export const isGood = (err: number) => err <= 0.03;

/** A 0–1 közötti hely számértéke. */
export const valueAt = (item: NLItem, t: number) => item.min + t * (item.max - item.min);
export const posOf = (item: NLItem, v: number) => (v - item.min) / (item.max - item.min);

/** Beírt szám: „2,5”, „-2.5”, „−3/4”, „1 2/3”, „1 000”. */
export function parseNumberInput(raw: string): number | null {
  const s = raw.trim().replace(/−/g, '-').replace(/\s+(?=\d{3}\b)/g, '').replace(',', '.');
  if (!s) return null;
  const mixed = s.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);
  if (mixed) {
    const d = Number(mixed[4]);
    if (!d) return null;
    const v = Number(mixed[2]) + Number(mixed[3]) / d;
    return mixed[1] ? -v : v;
  }
  const f = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (f) {
    const d = Number(f[2]);
    return d ? Number(f[1]) / d : null;
  }
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}

/** Egy hely értékének kiírása a szakasz méretéhez illő pontossággal. */
export function fmtAt(item: NLItem, v: number): string {
  const span = item.max - item.min;
  const dec = span >= 100 ? 0 : span >= 10 ? 1 : span >= 1 ? 2 : 3;
  return fmtNum(v, dec);
}
