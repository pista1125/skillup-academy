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

export const SZE_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8];

export const LEVEL_DESC: Record<number, string> = {
  1: 'Számok 10-ig és 20-ig, beosztással.',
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

function num(v: number) {
  return { value: v, label: fmtNum(v) };
}

export interface SzeTopic {
  id: string;
  title: string;
  example: string;
  gen: Gen;
}

const t = (level: number, key: string, title: string, example: string, gen: Gen): SzeTopic => ({ id: `sze${level}-${key}`, title, example, gen });

/** Szintenkénti feladattípusok (a beállításnál bepipálhatók). */
export const SZE_TOPICS: Record<number, SzeTopic[]> = {
  1: [
    t(1, 'n10', 'Számok 10-ig', '7 a 0–10 szakaszon', (r) => ({ ...seg(0, 10, 10, false), ...num(randInt(r, 1, 9)) })),
    t(1, 'n10f', '10-ig, beosztás nélkül', '4 a 0–10 szakaszon', (r) => ({ ...seg(0, 10, 0), ...num(randInt(r, 1, 9)) })),
    t(1, 'n20', 'Számok 20-ig', '13 a 0–20 szakaszon', (r) => ({ ...seg(0, 20, 20, false), ...num(innerInt(r, 0, 20)) })),
    t(1, 'n20h', '20-ig, csak a 10 jelölve', '16 a 0–10–20 szakaszon', (r) => ({ ...seg(0, 20, 2, true), ...num(innerInt(r, 0, 20)) })),
  ],
  2: [
    t(2, 'n20', 'Számok 20-ig', '17 a 0–20 szakaszon', (r) => ({ ...seg(0, 20, 20, false), ...num(innerInt(r, 0, 20)) })),
    t(2, 'n100', 'Számok 100-ig, tízesekkel', '64 a 0–100 szakaszon', (r) => ({ ...seg(0, 100, 10, true), ...num(innerInt(r, 0, 100)) })),
    t(2, 'n100h', '100-ig, csak az 50 jelölve', '30 a 0–50–100 szakaszon', (r) => ({ ...seg(0, 100, 2, true), ...num(innerInt(r, 0, 100)) })),
  ],
  3: [
    t(3, 'n1000', 'Számok 1000-ig', '640 a 0–1000 szakaszon', (r) => ({ ...seg(0, 1000, 10, true), ...num(innerInt(r, 0, 1000)) })),
    t(3, 'tens', 'Kerek tízesek 1000-ig', '370, felirat nélküli beosztás', (r) => ({ ...seg(0, 1000, 10, false), ...num(randInt(r, 2, 98) * 10) })),
    t(3, 'shift', 'Eltolt szakasz (pl. 300–400)', '346 a 300–400 szakaszon', (r) => {
      const a = randInt(r, 1, 8) * 100;
      return { ...seg(a, a + 100, 10, false), ...num(innerInt(r, a, a + 100)) };
    }),
    t(3, 'n100', '100-ig, felirat nélküli beosztás', '58 a 0–100 szakaszon', (r) => ({ ...seg(0, 100, 10, false), ...num(innerInt(r, 0, 100)) })),
  ],
  4: [
    t(4, 'n10000', 'Számok 10 000-ig', '4300 a 0–10 000 szakaszon', (r) => ({ ...seg(0, 10000, 10, false), ...num(innerInt(r, 1, 99) * 100) })),
    t(4, 'shift', 'Eltolt ezres szakasz (pl. 3000–4000)', '3450 a 3000–4000 szakaszon', (r) => {
      const a = randInt(r, 1, 8) * 1000;
      return { ...seg(a, a + 1000, 10, false), ...num(a + randInt(r, 2, 98) * 10) };
    }),
    t(4, 'frac1', 'Törtek 0 és 1 között', '3/4', (r) => {
      const [n, d] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 5], [4, 5]] as const);
      return { ...seg(0, 1, 0), value: n / d, label: fracLabel(n, d) };
    }),
    t(4, 'frac2', 'Törtek 0 és 2 között', '5/4', (r) => {
      const [n, d] = pick(r, [[3, 2], [5, 4], [7, 4], [1, 4], [4, 3], [5, 3]] as const);
      return { ...seg(0, 2, 2), value: n / d, label: fracLabel(n, d) };
    }),
  ],
  5: [
    t(5, 'dec1', 'Tizedes törtek 0 és 1 között', '0,35', (r) => {
      const v = randInt(r, 2, 98) / 100;
      return { ...seg(0, 1, 10, false), value: v, label: fmtNum(v, 2) };
    }),
    t(5, 'dec5', 'Tizedes törtek 0 és 5 között', '2,7', (r) => {
      const v = randInt(r, 1, 49) / 10;
      return { ...seg(0, 5, 5, true), value: v, label: fmtNum(v) };
    }),
    t(5, 'narrow', 'Szűk szakasz (pl. 2,4–2,5)', '2,47', (r) => {
      const base = randInt(r, 1, 8) + randInt(r, 0, 8) / 10;
      const v = base + randInt(r, 1, 9) / 100;
      return { ...seg(base, base + 0.1, 0), value: v, label: fmtNum(v, 2) };
    }),
    t(5, 'mixed', 'Törtek és vegyes számok', '1 2/3', (r) => {
      const d = pick(r, [3, 4, 5, 6, 8]);
      const n = randInt(r, 1, 3 * d - 1);
      return { ...seg(0, 3, 3, true), value: n / d, label: mixedLabel(n, d) };
    }),
  ],
  6: [
    t(6, 'int', 'Negatív egész számok (−20…20)', '−13', (r) => {
      const v = innerInt(r, -20, 20) || 7;
      return { ...seg(-20, 20, 8, false), value: v, label: fmtNum(v) };
    }),
    t(6, 'int100', 'Egészek −100 és 100 között', '−45', (r) => {
      const v = innerInt(r, -100, 100) || -35;
      return { ...seg(-100, 100, 4, true), value: v, label: fmtNum(v) };
    }),
    t(6, 'dec', 'Negatív tizedes törtek', '−1,6', (r) => {
      const v = -randInt(r, 1, 29) / 10;
      return { ...seg(-3, 3, 6, true), value: v, label: fmtNum(v) };
    }),
    t(6, 'frac', 'Negatív törtek', '−3/4', (r) => {
      const d = pick(r, [2, 3, 4, 5]);
      const n = -randInt(r, 1, 2 * d - 1);
      return { ...seg(-2, 2, 4, true), value: n / d, label: mixedLabel(n, d) };
    }),
  ],
  7: [
    t(7, 'frac', 'Racionális számok −1 és 1 között', '−5/6', (r) => {
      const d = pick(r, [3, 4, 5, 6, 8, 10]);
      let n = randInt(r, -d + 1, d - 1);
      if (n === 0) n = 1;
      return { ...seg(-1, 1, 0), value: n / d, label: fracLabel(n, d) };
    }),
    t(7, 'dec', 'Tizedes törtek −3 és 2 között', '−1,4', (r) => {
      const v = randInt(r, -29, 19) / 10 || 0.5;
      return { ...seg(-3, 2, 0), value: v, label: fmtNum(v) };
    }),
    t(7, 'sum', 'Törtek összege, különbsége', '3/4 + 1/3', (r) => {
      const [a, b, c, d] = pick(r, [[3, 4, 1, 3], [1, 2, 1, 3], [2, 5, 1, 2], [1, 4, 1, 6], [3, 4, -1, 2], [1, 3, -5, 6]] as const);
      const v = a / b + c / d;
      return { ...seg(-1, 2, 3, true), value: v, label: `${a}/${b} ${c < 0 ? '−' : '+'} ${Math.abs(c)}/${d}` };
    }),
  ],
  8: [
    t(8, 'sqrt', 'Négyzetgyökök becslése', '√50', (r) => {
      let n = randInt(r, 2, 99);
      if (Number.isInteger(Math.sqrt(n))) n += 1;
      return { ...seg(0, 10, 10, true), value: Math.sqrt(n), label: `√${n}` };
    }),
    t(8, 'normal', 'Normálalak', '3,2·10⁴', (r) => {
      const k = randInt(r, 3, 6);
      const m = randInt(r, 11, 99) / 10;
      const max = 10 ** (k + 1);
      return { ...seg(0, max, 10, false, (x) => (x === 0 ? '0' : `10${sup(k + 1)}`)), value: m * 10 ** k, label: `${fmtNum(m, 1)}·10${sup(k)}` };
    }),
    t(8, 'dec', 'Századok −1 és 1 között', '−0,37', (r) => {
      const v = randInt(r, -95, 95) / 100 || 0.25;
      return { ...seg(-1, 1, 0), value: v, label: fmtNum(v, 2) };
    }),
  ],
};

export const topicsFor = (level: number): SzeTopic[] => SZE_TOPICS[level] ?? SZE_TOPICS[5];

const TOPIC_BY_ID = new Map(Object.values(SZE_TOPICS).flat().map((x) => [x.id, x]));

/**
 * Feladatsor (ugyanaz a seed → ugyanazok a feladatok). `placeOnly`: csak elhelyezés (közös tippelés).
 * `topics`: a kiválasztott feladattípusok azonosítói, akár több évfolyamról is (üres vagy hiányzó = a szint összes típusa).
 */
export function itemStream(seed: number, level: number, placeOnly = false, topics?: string[]): () => NLItem {
  const rng = createRng(seed);
  const chosen = (topics ?? []).map((id) => TOPIC_BY_ID.get(id)).filter((x): x is SzeTopic => !!x);
  const gens = (chosen.length ? chosen : topicsFor(level)).map((x) => x.gen);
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
