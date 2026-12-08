import type { Inline, MNode } from '@/lib/vectorPdf/types';
import type { Rng } from './types';

export const MINUS = '−';

/** Seedelhető véletlenszám-generátor (mulberry32). */
export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export const ri = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
export const pick = <T>(rng: Rng, arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)];

export function shuffle<T>(rng: Rng, arr: readonly T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Szám magyar írásmóddal: tizedesvessző, valódi mínuszjel, 5 jegytől ezres tagolás. */
export function num(x: number): string {
  const r = Math.round(x * 1e6) / 1e6;
  const [int, dec] = Math.abs(r).toString().split('.');
  const grouped = int.length > 4 ? int.replace(/\B(?=(\d{3})+$)/g, ' ') : int;
  return (r < 0 ? MINUS : '') + grouped + (dec ? `,${dec}` : '');
}

/** Műveletben álló szám: a negatív zárójelbe kerül. */
export const par = (x: number) => (x < 0 ? `(${num(x)})` : num(x));

export const frac = (n: number | string, d: number | string): MNode => ({ t: 'frac', n: [String(n)], d: [String(d)] });
export const blank = (w?: number): MNode => ({ t: 'blank', w });
export const BOX: MNode = { t: 'blank', box: true };

/** Tört mint eredmény: egyszerűsítve; ha 1-nél nagyobb, vegyes számként is. */
export function fracAnswer(n: number, d: number): Inline {
  const g = gcd(n, d);
  const rn = n / g;
  const rd = d / g;
  if (rd === 1) return [num(rn)];
  if (rn > rd) return [frac(rn, rd), ' = ', ...mixed(Math.floor(rn / rd), rn % rd, rd)];
  return [frac(rn, rd)];
}

export const mixed = (whole: number, n: number, d: number): Inline => [String(whole), frac(n, d)];

/** -nak / -nek rag a szám kiejtett alakjához. */
export function nakNek(n: number): string {
  const back = 'nak';
  const front = 'nek';
  const ones = [null, front, front, back, front, front, back, front, back, front];
  const tens = [null, front, back, back, front, front, back, front, back, front];
  const v = Math.abs(Math.round(n));
  if (v === 0) return back;
  if (v % 10) return ones[v % 10]!;
  if (v % 100) return tens[(v % 100) / 10]!;
  if (v % 1000) return back; // száz
  if (v % 1_000_000) return front; // ezer
  return back; // millió
}
