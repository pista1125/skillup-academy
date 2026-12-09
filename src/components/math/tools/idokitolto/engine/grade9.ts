/**
 * 9. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 */
import type { Inline } from '@/lib/vectorPdf/types';
import type { Figure, PolygonFigure, Rng, TaskType } from './types';
import { MINUS, blank, frac, gcd, num, pick, ri, shuffle } from './util';
import { K, dir, eqTask, equation, nz, poly, sfrac, signed, sqrt, sup, term, termAbs, timesParen } from './grade8';

const setText = (xs: number[]) => `{${xs.join('; ')}}`;

function subset(rng: Rng, size: number): number[] {
  return shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, size).sort((a, b) => a - b);
}

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

/** Normálalak: mantissza 1 és 10 között, egész kitevő. */
function normal(value: number): [number, number] {
  let e = 0;
  let m = value;
  while (Math.abs(m) >= 10) { m /= 10; e++; }
  while (Math.abs(m) < 1) { m *= 10; e--; }
  return [Math.round(m * 1e6) / 1e6, e];
}
const normalInline = (m: number, e: number): Inline => (e === 0 ? [num(m)] : [num(m), ' · ', sup('10', e)]);

/** Lineáris hozzárendelési szabály: m = mn/md, b egész. */
function linRule(mn: number, md: number, b: number): Inline {
  if (mn === 0) return [num(b)];
  const rest = b === 0 ? '' : signed(b);
  if (md === 1) return [term(mn, 'x') + rest];
  return [...(mn < 0 ? [MINUS] : []), frac(Math.abs(mn), md), `x${rest}`];
}

/** a·|x − u| + v alakú szabály (a = ±1). */
const absRule = (a: number, u: number, v: number) =>
  `${a < 0 ? MINUS : ''}|${poly([[1, 'x'], [-u, '']])}|${v === 0 ? '' : signed(v)}`;

/** Háromszög a megadott szögekkel (fokban), AB vízszintes alappal. */
function triangle(alpha: number, beta: number): [number, number][] {
  const gamma = 180 - alpha - beta;
  const b = (10 * Math.sin((beta * Math.PI) / 180)) / Math.sin((gamma * Math.PI) / 180);
  const [cx, cy] = dir(alpha);
  return [[0, 0], [10, 0], [b * cx, b * cy]];
}

/**
 * Konvex négyszög a megadott belső szögekkel: AB = 10, BC = q, a CD és DA hosszát
 * a záródásból számoljuk. null, ha nincs ilyen (vagy túl torz).
 */
function quadrilateral(a: number, b: number, c: number, q: number): [number, number][] | null {
  const u0 = dir(0);
  const u1 = dir(180 - b);
  const u2 = dir(360 - b - c);
  const u3 = dir(180 + a);
  const R: [number, number] = [-(10 * u0[0] + q * u1[0]), -(10 * u0[1] + q * u1[1])];
  const det = u2[0] * u3[1] - u2[1] * u3[0];
  if (Math.abs(det) < 1e-9) return null;
  const s = (R[0] * u3[1] - R[1] * u3[0]) / det;
  const t = (u2[0] * R[1] - u2[1] * R[0]) / det;
  if (s < 4 || t < 4 || s > 16 || t > 16) return null;
  const B: [number, number] = [10, 0];
  const C: [number, number] = [B[0] + q * u1[0], B[1] + q * u1[1]];
  const D: [number, number] = [C[0] + s * u2[0], C[1] + s * u2[1]];
  return [[0, 0], B, C, D];
}

const GREEK = ['α', 'β', 'γ', 'δ'];

/** Szögfeliratos sokszög: az ismeretlen szögnél a görög betű áll. */
function angleFigure(pts: [number, number][], degs: number[], unknown: number, shown: number[]): PolygonFigure {
  const names = ['A', 'B', 'C', 'D'];
  return {
    kind: 'polygon', pts,
    vertices: pts.map((_, i) => ({ i, name: names[i] })),
    angles: shown.map((i) => ({ i, text: [i === unknown ? GREEK[i] : `${degs[i]}°`] })),
  };
}

const G_SET = 'Halmazok, kombinatorika';
const G_NUM = 'Számhalmazok, hatványok';
const G_ALG = 'Algebrai kifejezések';
const G_EQ = 'Egyenletek';
const G_FUN = 'Függvények';
const G_TRI = 'Háromszögek';
const G_QUAD = 'Négyszögek, transzformációk';

export const GRADE9: TaskType[] = [
  // ─── Halmazok, kombinatorika ───────────────────────────────────────────
  {
    id: 'w9-halmaz-muvelet', grade: 9, group: G_SET, title: 'Halmazműveletek', instruction: 'Sorold fel az elemeit!',
    gen: (rng) => {
      let A: number[], B: number[];
      do {
        A = subset(rng, ri(rng, 3, 5));
        B = subset(rng, ri(rng, 3, 5));
      } while (!A.some((x) => B.includes(x)) || A.every((x) => B.includes(x)) || B.every((x) => A.includes(x)));
      const op = ri(rng, 0, 3);
      const res = [
        A.filter((x) => B.includes(x)),
        [...new Set([...A, ...B])].sort((p, q) => p - q),
        A.filter((x) => !B.includes(x)),
        B.filter((x) => !A.includes(x)),
      ][op];
      const label = ['Metszetük:', 'Uniójuk:', 'A \\ B =', 'B \\ A ='][op];
      return {
        key: K(setText(A), setText(B), op),
        body: [`A = ${setText(A)}, B = ${setText(B)}. ${label} `, blank(4)],
        answer: [setText(res)],
      };
    },
  },
  {
    id: 'w9-halmaz-elemszam', grade: 9, group: G_SET, title: 'Halmazok elemszáma',
    gen: (rng) => {
      const [x, y] = pick(rng, [['focizik', 'úszik'], ['fut', 'úszik'], ['fut', 'focizik']] as const);
      const c = ri(rng, 2, 8);
      const a = c + ri(rng, 1, 10);
      const b = c + ri(rng, 1, 10);
      const form = ri(rng, 0, 2);
      const facts = `${a} ${x}, ${b} ${y}, ${c} mindkettőt`;
      if (form === 0) return { key: K(0, a, b, c, x, y), body: [`${facts}. Legalább egyet: `, blank(2)], answer: [num(a + b - c)] };
      if (form === 1) return { key: K(1, a, b, c, x, y), body: [`${facts}. Csak ${x}: `, blank(2)], answer: [num(a - c)] };
      const n = a + b - c + ri(rng, 0, 6);
      return { key: K(2, n, a, b, c, x, y), body: [`${n} fő: ${facts}. Egyik sem: `, blank(2)], answer: [num(n - (a + b - c))] };
    },
  },
  {
    id: 'w9-faktorialis', grade: 9, group: G_SET, title: 'Faktoriális',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) { const n = ri(rng, 0, 8); return { key: K(0, n), ...eqTask([`${n}!`], [num(fact(n))], 3) }; }
      if (form === 1) { const n = ri(rng, 3, 15); return { key: K(1, n), ...eqTask([`${n}! : ${n - 1}!`], [num(n)]) }; }
      if (form === 2) { const n = ri(rng, 4, 12); return { key: K(2, n), ...eqTask([frac(`${n}!`, `${n - 2}!`)], [num(n * (n - 1))], 2.4) }; }
      const [a, b] = [ri(rng, 0, 5), ri(rng, 0, 5)];
      return { key: K(3, a, b), ...eqTask([`${a}! + ${b}!`], [num(fact(a) + fact(b))]) };
    },
  },
  {
    id: 'w9-sorbarendezes', grade: 9, group: G_SET, title: 'Hányféleképpen?',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      if (form === 0) { const n = ri(rng, 3, 7); return { key: K(0, n), body: [`${n} különböző könyv egy polcon: `, blank(2.4), ' féle'], answer: [`${num(fact(n))} féle`] }; }
      if (form === 1) { const n = ri(rng, 4, 10); return { key: K(1, n), body: [`${n} futó, dobogós helyek: `, blank(2.4), ' féle'], answer: [`${num(n * (n - 1) * (n - 2))} féle`] }; }
      if (form === 2) { const n = ri(rng, 5, 30); return { key: K(2, n), body: [`${n} tanulóból elnök és titkár: `, blank(2.4), ' féle'], answer: [`${num(n * (n - 1))} féle`] }; }
      if (form === 3) {
        const [k, d] = [ri(rng, 2, 4), pick(rng, [2, 3, 4, 5, 10])];
        return { key: K(3, k, d), body: [`${k} jegyű kód ${d} féle jegyből: `, blank(2.4), ' féle'], answer: [`${num(d ** k)} féle`] };
      }
      const [n, m] = [ri(rng, 2, 8), ri(rng, 2, 6)];
      return { key: K(4, n, m), body: [`${n} póló, ${m} nadrág: `, blank(2.4), ' öltözet'], answer: [`${num(n * m)} öltözet`] };
    },
  },

  // ─── Számhalmazok, hatványok ───────────────────────────────────────────
  {
    id: 'w9-szamhalmaz', grade: 9, group: G_NUM, title: 'Számhalmazok', instruction: 'Melyik a legszűkebb számhalmaz?',
    gen: (rng) => {
      const form = ri(rng, 0, 7);
      let item: Inline;
      let answer: string;
      if (form === 0) { item = [num(ri(rng, 0, 40))]; answer = 'természetes'; }
      else if (form === 1) { item = [num(-ri(rng, 1, 40))]; answer = 'egész'; }
      else if (form === 2) {
        const q = ri(rng, 2, 9);
        let p = ri(rng, 1, 20);
        while (gcd(p, q) !== 1) p = ri(rng, 1, 20);
        item = sfrac(rng() < 0.5 ? -p : p, q);
        answer = 'racionális';
      } else if (form === 3) {
        let v = ri(rng, 1, 99);
        if (v % 10 === 0) v += 1;
        item = [num((rng() < 0.4 ? -v : v) / 10)];
        answer = 'racionális';
      } else if (form === 4) {
        let n = ri(rng, 2, 50);
        while (Number.isInteger(Math.sqrt(n))) n = ri(rng, 2, 50);
        item = rng() < 0.3 ? [MINUS, sqrt(num(n))] : [sqrt(num(n))];
        answer = 'irracionális';
      } else if (form === 5) {
        const k = ri(rng, 1, 12);
        const neg = rng() < 0.4;
        item = neg ? [MINUS, sqrt(num(k * k))] : [sqrt(num(k * k))];
        answer = neg ? 'egész' : 'természetes';
      } else if (form === 6) {
        item = pick(rng, [['π'], ['2π'], [frac('π', 2)], ['π + 1'], [sqrt('2'), ' + 1'], ['3', sqrt('3')]] as Inline[]);
        answer = 'irracionális';
      } else {
        const q = ri(rng, 2, 6);
        const k = ri(rng, 1, 6);
        const neg = rng() < 0.4;
        item = [...(neg ? [MINUS] : []), frac(k * q, q)];
        answer = neg ? 'egész' : 'természetes';
      }
      return { key: K(form, JSON.stringify(item)), body: [...item, '   →   ', blank(5)], answer: [answer] };
    },
  },
  {
    id: 'w9-hatvany-negativ', grade: 9, group: G_NUM, title: 'Negatív és nulla kitevő',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      if (form === 0) {
        const b = pick(rng, [2, 3, 4, 5, 6]);
        const k = ri(rng, 1, b === 2 ? 5 : 3);
        return { key: K(0, b, k), ...eqTask([sup(num(b), -k)], sfrac(1, b ** k), 2.4) };
      }
      if (form === 1) {
        const k = ri(rng, 1, 4);
        return { key: K(1, k), ...eqTask([sup('10', -k)], [frac(1, num(10 ** k)), ' = ', num(10 ** -k)], 3) };
      }
      if (form === 2) {
        const [p, q] = pick(rng, [[1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 2], [1, 5], [4, 3]] as const);
        const k = ri(rng, 1, 2);
        return { key: K(2, p, q, k), ...eqTask([sup(['(', frac(p, q), ')'], -k)], sfrac(q ** k, p ** k), 2.4) };
      }
      if (form === 3) {
        const b = pick(rng, [-2, -3]);
        const k = ri(rng, 1, 3);
        return { key: K(3, b, k), ...eqTask([sup(`(${num(b)})`, -k)], sfrac(1, b ** k), 2.4) };
      }
      const b = pick(rng, ['7', '15', '(−3)', '0,5', '100']);
      return { key: K(4, b), ...eqTask([sup(b, 0)], ['1'], 2) };
    },
  },
  {
    id: 'w9-hatvany-azonossag', grade: 9, group: G_NUM, title: 'Hatványazonosságok egész kitevővel', instruction: 'Melyik szám kerül a négyzetbe?',
    gen: (rng) => {
      const z = pick(rng, ['a', 'x', 'b']);
      const box = sup(z, [{ t: 'blank', box: true }]);
      const form = ri(rng, 0, 3);
      const m = nz(rng, -6, 8);
      const n = nz(rng, -6, 6);
      if (form === 0) return { key: K(0, z, m, n), body: [sup(z, m), ' · ', sup(z, n), ' = ', box], answer: [num(m + n)] };
      if (form === 1) return { key: K(1, z, m, n), body: [sup(z, m), ' : ', sup(z, n), ' = ', box], answer: [num(m - n)] };
      if (form === 2) {
        const q = nz(rng, -3, 3);
        return { key: K(2, z, n, q), body: [sup(['(', sup(z, n), ')'], q), ' = ', box], answer: [num(n * q)] };
      }
      const p = nz(rng, -5, 5);
      return { key: K(3, z, m, n, p), body: [sup(z, m), ' · ', sup(z, n), ' : ', sup(z, p), ' = ', box], answer: [num(m + n - p)] };
    },
  },
  {
    id: 'w9-normalalak', grade: 9, group: G_NUM, title: 'Normálalak', instruction: 'Írd át a másik alakba!',
    gen: (rng) => {
      const m = rng() < 0.4 ? ri(rng, 1, 9) : ri(rng, 11, 99) / 10;
      const big = rng() < 0.5;
      const e = big ? ri(rng, 3, 9) : -ri(rng, 1, 4);
      const value = big ? Math.round(m * 10 ** e) : Math.round(m * 10 ** (e + 6)) / 1e6;
      const toNormal = rng() < 0.6;
      if (toNormal) return { key: K('n', m, e), ...eqTask([num(value)], normalInline(m, e), 5) };
      return { key: K('s', m, e), ...eqTask(normalInline(m, e), [num(value)], 4.4) };
    },
  },
  {
    id: 'w9-normalalak-muvelet', grade: 9, group: G_NUM, title: 'Számolás normálalakkal', instruction: 'Az eredményt normálalakban add meg!',
    gen: (rng) => {
      const p = nz(rng, -5, 9);
      const q = nz(rng, -5, 9);
      if (rng() < 0.55) {
        const [a, b] = [ri(rng, 1, 9), ri(rng, 2, 9)];
        const [m, e] = normal(a * b);
        const expr: Inline = ['(', num(a), ' · ', sup('10', p), ') · (', num(b), ' · ', sup('10', q), ')'];
        return { key: K('m', a, b, p, q), ...eqTask(expr, normalInline(m, e + p + q), 4.4) };
      }
      const b = pick(rng, [2, 4, 5, 8]);
      const a = ri(rng, 1, 9);
      const [m, e] = normal(a / b);
      const expr: Inline = ['(', num(a), ' · ', sup('10', p), ') : (', num(b), ' · ', sup('10', q), ')'];
      return { key: K('d', a, b, p, q), ...eqTask(expr, normalInline(m, e + p - q), 4.4) };
    },
  },

  // ─── Algebrai kifejezések ──────────────────────────────────────────────
  {
    id: 'w9-nevezetes', grade: 9, group: G_ALG, title: 'Nevezetes azonosságok', instruction: 'Bontsd fel a zárójelet!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const p = ri(rng, 1, 4);
      const q = nz(rng, -6, 6);
      if (form === 0) {
        const expr = `(${poly([[p, 'x'], [q, '']])})²`;
        return { key: expr, ...eqTask([expr], [poly([[p * p, 'x²'], [2 * p * q, 'x'], [q * q, '']])], 5) };
      }
      if (form === 1) {
        const expr = `(${poly([[p, 'x'], [q, 'y']])})²`;
        return { key: expr, ...eqTask([expr], [poly([[p * p, 'x²'], [2 * p * q, 'xy'], [q * q, 'y²']])], 5.4) };
      }
      if (form === 2) {
        const r = Math.abs(q);
        const expr = `(${poly([[p, 'x'], [r, '']])})(${poly([[p, 'x'], [-r, '']])})`;
        return { key: expr, ...eqTask([expr], [poly([[p * p, 'x²'], [-r * r, '']])], 4) };
      }
      const expr = `(${poly([[1, 'x'], [q, '']])})² ${MINUS} x²`;
      return { key: expr, ...eqTask([expr], [poly([[2 * q, 'x'], [q * q, '']])], 4) };
    },
  },
  {
    id: 'w9-szorzatta', grade: 9, group: G_ALG, title: 'Szorzattá alakítás', instruction: 'Alakítsd szorzattá!',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      if (form === 0) {
        const q = ri(rng, 1, 12);
        return { key: K(0, q), ...eqTask([poly([[1, 'x²'], [-q * q, '']])], [`(x + ${q})(x ${MINUS} ${q})`], 5) };
      }
      if (form === 1) {
        const p = ri(rng, 2, 5);
        let q = ri(rng, 1, 9);
        while (gcd(p, q) !== 1) q = ri(rng, 1, 9);
        return { key: K(1, p, q), ...eqTask([poly([[p * p, 'x²'], [-q * q, '']])], [`(${p}x + ${q})(${p}x ${MINUS} ${q})`], 5) };
      }
      if (form === 2) {
        const q = nz(rng, -9, 9);
        return { key: K(2, q), ...eqTask([poly([[1, 'x²'], [2 * q, 'x'], [q * q, '']])], [`(${poly([[1, 'x'], [q, '']])})²`], 4) };
      }
      if (form === 3) {
        const g = ri(rng, 1, 5);
        const p = ri(rng, 1, 5);
        let r = nz(rng, -7, 7);
        while (gcd(p, Math.abs(r)) !== 1) r = nz(rng, -7, 7);
        return { key: K(3, g, p, r), ...eqTask([poly([[g * p, 'x²'], [g * r, 'x']])], [`${termAbs(g, 'x')}(${poly([[p, 'x'], [r, '']])})`], 4.4) };
      }
      const [k, q] = [ri(rng, 2, 5), ri(rng, 1, 6)];
      return { key: K(4, k, q), ...eqTask([poly([[k, 'x²'], [-k * q * q, '']])], [`${k}(x + ${q})(x ${MINUS} ${q})`], 5.4) };
    },
  },
  {
    id: 'w9-algebrai-tort', grade: 9, group: G_ALG, title: 'Algebrai törtek egyszerűsítése', instruction: 'Egyszerűsíts!',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      const q = ri(rng, 1, 9);
      if (form === 0) {
        const s = rng() < 0.5 ? 1 : -1;
        return { key: K(0, q, s), ...eqTask([frac(poly([[1, 'x²'], [-q * q, '']]), poly([[1, 'x'], [s * q, '']]))], [poly([[1, 'x'], [-s * q, '']])], 3) };
      }
      if (form === 1) {
        const k = nz(rng, -9, 9);
        return { key: K(1, k), ...eqTask([frac(poly([[1, 'x²'], [k, 'x']]), 'x')], [poly([[1, 'x'], [k, '']])], 3) };
      }
      if (form === 2) {
        const r = nz(rng, -9, 9);
        return { key: K(2, r), ...eqTask([frac(poly([[1, 'x²'], [2 * r, 'x'], [r * r, '']]), poly([[1, 'x'], [r, '']]))], [poly([[1, 'x'], [r, '']])], 3) };
      }
      if (form === 3) {
        const k = ri(rng, 2, 9);
        const r = nz(rng, -9, 9);
        return { key: K(3, k, r), ...eqTask([frac(poly([[k, 'x'], [k * r, '']]), poly([[1, 'x'], [r, '']]))], [num(k)], 2) };
      }
      return { key: K(4, q), ...eqTask([frac(poly([[1, 'x²'], [-q * q, '']]), poly([[1, 'x²'], [q, 'x']]))], [frac(poly([[1, 'x'], [-q, '']]), 'x')], 3) };
    },
  },

  // ─── Egyenletek ────────────────────────────────────────────────────────
  {
    id: 'w9-egyenlet', grade: 9, group: G_EQ, title: 'Elsőfokú egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const x = nz(rng, -6, 9);
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const [c, k, p] = [ri(rng, 1, 15), ri(rng, 2, 5), nz(rng, -6, 6)];
        const m = ri(rng, 1, 5);
        const d = c - k * (x + p) - m * x;
        const lhs = `${c} ${MINUS} ${timesParen(k, poly([[1, 'x'], [p, '']]))}`;
        const rhs = poly([[m, 'x'], [d, '']]);
        return { key: K(lhs, rhs), ...equation(lhs, rhs, x) };
      }
      if (form === 1) {
        const k = ri(rng, 2, 6);
        let m = ri(rng, 2, 6);
        while (m === k) m = ri(rng, 2, 6);
        const [p, q] = [nz(rng, -5, 5), nz(rng, -5, 5)];
        const lhs = `${timesParen(k, poly([[1, 'x'], [p, '']]))} ${MINUS} ${timesParen(m, poly([[1, 'x'], [q, '']]))}`;
        return { key: lhs, ...equation(lhs, num(k * (x + p) - m * (x + q)), x) };
      }
      const [a, b, c] = [ri(rng, 3, 9), ri(rng, 1, 4), nz(rng, -9, 9)];
      let d = ri(rng, 1, 5);
      while (d === a - b) d = ri(rng, 1, 5);
      const e = (a - b) * x - c - d * x;
      const lhs = `${termAbs(a, 'x')} ${MINUS} (${poly([[b, 'x'], [c, '']])})`;
      const rhs = poly([[d, 'x'], [e, '']]);
      return { key: K(lhs, rhs), ...equation(lhs, rhs, x) };
    },
  },
  {
    id: 'w9-egyenlet-tortes', grade: 9, group: G_EQ, title: 'Törtes egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const [a, b] = pick(rng, [[2, 3], [2, 4], [3, 6], [2, 5], [3, 4], [4, 6], [2, 6]] as const);
        const l = (a * b) / gcd(a, b);
        const x = l * nz(rng, -3, 4);
        return { key: K(0, a, b, x), ...equation([frac('x', a), ' + ', frac('x', b)], num(x / a + x / b), x) };
      }
      if (form === 1) {
        let a = 0, b = 0, p = 0, q = 0, x = 0;
        do {
          [a, b] = shuffle(rng, [2, 3, 4, 5]).slice(0, 2);
          const t = nz(rng, -4, 5);
          x = ri(rng, -8, 10);
          p = a * t - x;
          q = b * t - x;
        } while (p === 0 || q === 0 || Math.abs(p) > 12 || Math.abs(q) > 12);
        return { key: K(1, a, b, p, q), ...equation([frac(poly([[1, 'x'], [p, '']]), a)], [frac(poly([[1, 'x'], [q, '']]), b)], x) };
      }
      const a = pick(rng, [2, 3, 4]);
      const t = nz(rng, -5, 6);
      const p = nz(rng, -6, 6);
      const x = a * t - p;
      return { key: K(2, a, p, t), ...equation([frac(poly([[1, 'x'], [p, '']]), a), signed(-1, 'x')], num(t - x), x) };
    },
  },
  {
    id: 'w9-egyenletrendszer', grade: 9, group: G_EQ, title: 'Egyenletrendszerek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const x = ri(rng, -5, 8);
      const y = ri(rng, -5, 8);
      let a1 = 1, b1 = 1, a2 = 1, b2 = -1;
      if (rng() < 0.6) {
        do {
          [a1, b1, a2, b2] = [ri(rng, 1, 3), nz(rng, -2, 2), ri(rng, 1, 3), nz(rng, -2, 2)];
        } while (a1 * b2 - a2 * b1 === 0);
      }
      const e1 = `${poly([[a1, 'x'], [b1, 'y']])} = ${num(a1 * x + b1 * y)}`;
      const e2 = `${poly([[a2, 'x'], [b2, 'y']])} = ${num(a2 * x + b2 * y)}`;
      return { key: K(e1, e2), body: [`${e1};   ${e2}`, '    x = ', blank(1.6), ', y = ', blank(1.6)], answer: [`x = ${num(x)}, y = ${num(y)}`] };
    },
  },
  {
    id: 'w9-abszolut-egyenlet', grade: 9, group: G_EQ, title: 'Abszolútértékes egyenletek', instruction: 'Add meg az összes megoldást!',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      const p = nz(rng, -6, 6);
      const inner = `|${poly([[1, 'x'], [-p, '']])}|`;
      const sols = (xs: number[]) => (xs.length === 0 ? 'nincs megoldás' : [...new Set(xs)].sort((u, v) => u - v).map((v) => `x = ${num(v)}`).join(' vagy '));
      let lhs = inner;
      let rhs: number;
      let xs: number[];
      if (form === 0) { const q = ri(rng, 1, 9); rhs = q; xs = [p - q, p + q]; }
      else if (form === 1) { rhs = 0; xs = [p]; }
      else if (form === 2) { rhs = -ri(rng, 1, 9); xs = []; }
      else if (form === 3) {
        const q = ri(rng, 1, 7);
        const r = nz(rng, -5, 5);
        lhs = inner + signed(r);
        rhs = q + r;
        xs = [p - q, p + q];
      } else {
        const k = ri(rng, 2, 5);
        const q = ri(rng, 1, 6);
        lhs = `|${k}x|`;
        rhs = k * q;
        xs = [-q, q];
      }
      return { key: K(lhs, rhs), body: [lhs, ' = ', num(rhs), ',   ', blank(4)], answer: [sols(xs)] };
    },
  },

  // ─── Függvények ────────────────────────────────────────────────────────
  {
    id: 'w9-fv-helyettesites', grade: 9, group: G_FUN, title: 'Függvényérték',
    gen: (rng) => {
      const f = pick(rng, ['f', 'g', 'h']);
      const x = ri(rng, -4, 4);
      const form = ri(rng, 0, 3);
      let rule: string;
      let val: number;
      if (form === 0) { const [c, d] = [nz(rng, -5, 5), ri(rng, -6, 6)]; rule = poly([[1, 'x²'], [c, 'x'], [d, '']]); val = x * x + c * x + d; }
      else if (form === 1) { const [u, v] = [nz(rng, -4, 4), ri(rng, -5, 5)]; rule = absRule(1, u, v); val = Math.abs(x - u) + v; }
      else if (form === 2) { const [a, b] = [nz(rng, -3, 3), ri(rng, -6, 6)]; rule = poly([[a, 'x²'], [b, '']]); val = a * x * x + b; }
      else { const u = nz(rng, -4, 4); rule = `(${poly([[1, 'x'], [u, '']])})²`; val = (x + u) ** 2; }
      return { key: K(rule, x), body: [`${f}(x) = ${rule}`, ',   ', `${f}(${num(x)})`, ' = ', blank(2)], answer: [num(val)] };
    },
  },
  {
    id: 'w9-zerushely', grade: 9, group: G_FUN, title: 'Zérushely', instruction: 'Hol nulla a függvény értéke?',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      let rule: string;
      let zs: number[];
      if (form === 0) { const [a, r] = [nz(rng, -5, 5), ri(rng, -6, 6)]; rule = poly([[a, 'x'], [-a * r, '']]); zs = [r]; }
      else if (form === 1) { const q = ri(rng, 1, 9); rule = poly([[1, 'x²'], [-q * q, '']]); zs = [-q, q]; }
      else if (form === 2) { const [u, q] = [ri(rng, -4, 4), ri(rng, 1, 5)]; rule = absRule(1, u, -q); zs = [u - q, u + q]; }
      else { const u = nz(rng, -6, 6); rule = `(${poly([[1, 'x'], [-u, '']])})²`; zs = [u]; }
      return {
        key: K(rule),
        body: [`f(x) = ${rule},  zérushely: `, blank(4)],
        answer: [zs.map((z) => `x = ${num(z)}`).join(' és ')],
      };
    },
  },
  {
    id: 'w9-linfv-leolvasas', grade: 9, group: G_FUN, title: 'Lineáris függvény a grafikonról', instruction: 'Add meg a hozzárendelési szabályt!',
    gen: (rng) => {
      const [mn, md] = pick(rng, [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [-1, 3], [0, 1]] as const);
      let b = ri(rng, -3, 3);
      if (mn === 0 && b === 0) b = 2;
      const figure: Figure = { kind: 'coords', x: [-5, 5], y: [-4, 4], lines: [{ m: mn / md, b }] };
      return { key: K(mn, md, b), figure, body: ['f(x) = ', blank(5)], answer: ['f(x) = ', ...linRule(mn, md, b)] };
    },
  },
  {
    id: 'w9-absfv-leolvasas', grade: 9, group: G_FUN, title: 'Abszolútérték-függvény a grafikonról', instruction: 'Add meg a hozzárendelési szabályt!',
    gen: (rng) => {
      const a = rng() < 0.65 ? 1 : -1;
      const u = ri(rng, -2, 2);
      const v = a > 0 ? ri(rng, -2, 2) : ri(rng, 0, 2);
      const room = a > 0 ? 5 - v : v + 3;
      const xl = Math.max(-5, u - room);
      const xr = Math.min(5, u + room);
      const f = (x: number) => a * Math.abs(x - u) + v;
      const figure: Figure = {
        kind: 'coords', x: [-5, 5], y: [-3, 5],
        segments: [{ a: [xl, f(xl)], b: [u, v] }, { a: [u, v], b: [xr, f(xr)] }],
      };
      return { key: K(a, u, v), figure, body: ['f(x) = ', blank(5)], answer: [`f(x) = ${absRule(a, u, v)}`] };
    },
  },
  {
    id: 'w9-ertekkeszlet', grade: 9, group: G_FUN, title: 'Értékkészlet',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 3) {
        const m = nz(rng, -3, 3);
        const b = ri(rng, -4, 4);
        const lo = ri(rng, -3, 1);
        const hi = lo + ri(rng, 2, 4);
        const [y1, y2] = [m * lo + b, m * hi + b].sort((p, q) => p - q);
        const rule = poly([[m, 'x'], [b, '']]);
        return {
          key: K(3, rule, lo, hi),
          body: [`f(x) = ${rule}, ha ${num(lo)} ≤ x ≤ ${num(hi)}. Értékkészlet: `, blank(4)],
          answer: [`[${num(y1)}; ${num(y2)}]`],
        };
      }
      const u = ri(rng, -5, 5);
      const v = ri(rng, -6, 6);
      let rule: string;
      let ans: string;
      if (form === 0) { rule = absRule(1, u, v); ans = `f(x) ≥ ${num(v)}`; }
      else if (form === 1) { rule = absRule(-1, u, v); ans = `f(x) ≤ ${num(v)}`; }
      else { rule = u === 0 ? poly([[1, 'x²'], [v, '']]) : `(${poly([[1, 'x'], [-u, '']])})²${v === 0 ? '' : signed(v)}`; ans = `f(x) ≥ ${num(v)}`; }
      return { key: K(form, rule), body: [`f(x) = ${rule}.  Értékkészlet: `, blank(4)], answer: [ans] };
    },
  },

  // ─── Háromszögek ───────────────────────────────────────────────────────
  {
    id: 'w9-haromszog-szog', grade: 9, group: G_TRI, title: 'A háromszög hiányzó szöge',
    gen: (rng) => {
      let a: number, b: number;
      do { a = ri(rng, 25, 110); b = ri(rng, 25, 110); } while (180 - a - b < 25);
      const degs = [a, b, 180 - a - b];
      const unknown = ri(rng, 0, 2);
      return {
        key: K(a, b, unknown),
        figure: angleFigure(triangle(a, b), degs, unknown, [0, 1, 2]),
        body: [`${GREEK[unknown]} = `, blank(2)], answer: [`${GREEK[unknown]} = ${degs[unknown]}°`],
      };
    },
  },
  {
    id: 'w9-egyenlo-szaru', grade: 9, group: G_TRI, title: 'Egyenlő szárú háromszög szögei',
    gen: (rng) => {
      const phi = ri(rng, 25, 78);
      const degs = [phi, phi, 180 - 2 * phi];
      const askApex = rng() < 0.5;
      const pts = triangle(phi, phi);
      const unknown = askApex ? 2 : 0;
      return {
        key: K(phi, askApex ? 1 : 0), figure: { ...angleFigure(pts, degs, unknown, [askApex ? 0 : 2, unknown]), h: 22 },
        body: [`AC = BC,  ${GREEK[unknown]} = `, blank(2)], answer: [`${GREEK[unknown]} = ${degs[unknown]}°`],
      };
    },
  },
  {
    id: 'w9-haromszog-egyenlotlenseg', grade: 9, group: G_TRI, title: 'Létezik ilyen háromszög?', instruction: 'Válaszolj: igen vagy nem!',
    gen: (rng) => {
      const a = ri(rng, 2, 12);
      const b = ri(rng, 2, 12);
      const ok = rng() < 0.5;
      const c = ok ? ri(rng, Math.abs(a - b) + 1, a + b - 1) : rng() < 0.5 ? a + b + ri(rng, 0, 4) : Math.max(1, Math.abs(a - b) - ri(rng, 0, 2));
      const exists = a + b > c && a + c > b && b + c > a;
      return { key: K(a, b, c), body: [`a = ${a} cm, b = ${b} cm, c = ${c} cm   `, blank(2)], answer: [exists ? 'igen' : 'nem'] };
    },
  },
  {
    id: 'w9-thalesz', grade: 9, group: G_TRI, title: 'Thalész-tétel', instruction: 'AB a kör átmérője.',
    gen: (rng) => {
      const alpha = ri(rng, 20, 70);
      const C = dir(2 * alpha);
      const circle = Array.from({ length: 40 }, (_, i) => ({ from: dir(i * 9), to: dir((i + 1) * 9), solid: true }));
      const askGamma = rng() < 0.25;
      const figure: PolygonFigure = {
        kind: 'polygon', pts: [[-1, 0], [1, 0], C], h: 36,
        vertices: [{ i: 0, name: 'A' }, { i: 1, name: 'B' }, { i: 2, name: 'C' }],
        angles: askGamma ? [{ i: 0, text: [`${alpha}°`] }, { i: 2, text: ['γ'] }] : [{ i: 0, text: [`${alpha}°`] }, { i: 1, text: ['β'] }],
        extra: circle,
      };
      return askGamma
        ? { key: K('g', alpha), figure, body: ['γ = ', blank(2)], answer: ['γ = 90°'] }
        : { key: K('b', alpha), figure, body: ['β = ', blank(2)], answer: [`β = ${90 - alpha}°`] };
    },
  },

  // ─── Négyszögek, transzformációk ───────────────────────────────────────
  {
    id: 'w9-negyszog-szog', grade: 9, group: G_QUAD, title: 'A négyszög hiányzó szöge',
    gen: (rng) => {
      let degs: number[] = [90, 90, 90, 90];
      let pts: [number, number][] | null = null;
      for (let tries = 0; tries < 60 && !pts; tries++) {
        degs = [ri(rng, 60, 130), ri(rng, 60, 130), ri(rng, 60, 130)];
        degs.push(360 - degs[0] - degs[1] - degs[2]);
        if (degs[3] < 55 || degs[3] > 140) continue;
        pts = quadrilateral(degs[0], degs[1], degs[2], ri(rng, 5, 9));
      }
      if (!pts) { degs = [90, 90, 90, 90]; pts = quadrilateral(90, 90, 90, 6)!; }
      const unknown = ri(rng, 0, 3);
      return {
        key: K(...degs, unknown),
        figure: angleFigure(pts, degs, unknown, [0, 1, 2, 3]),
        body: [`${GREEK[unknown]} = `, blank(2)], answer: [`${GREEK[unknown]} = ${degs[unknown]}°`],
      };
    },
  },
  {
    id: 'w9-negyszog-nevezetes', grade: 9, group: G_QUAD, title: 'Nevezetes négyszögek szögei',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const ask = ri(rng, 1, 3);
      if (form < 2) {
        const alpha = rng() < 0.7 ? ri(rng, 40, 85) : ri(rng, 95, 135);
        const s = form === 0 ? ri(rng, 5, 8) : 10;
        const [cx, cy] = dir(alpha);
        const pts: [number, number][] = [[0, 0], [10, 0], [10 + s * cx, s * cy], [s * cx, s * cy]];
        const degs = [alpha, 180 - alpha, alpha, 180 - alpha];
        const name = form === 0 ? 'Paralelogramma' : 'Rombusz';
        return {
          key: K(form, alpha, ask), figure: { ...angleFigure(pts, degs, ask, [0, ask]), h: 20 },
          body: [`${name}.  ${GREEK[ask]} = `, blank(2)], answer: [`${GREEK[ask]} = ${degs[ask]}°`],
        };
      }
      const phi = ri(rng, 45, 80);
      const s = ri(rng, 4, 6);
      const [cx, cy] = dir(phi);
      const pts: [number, number][] = [[0, 0], [12, 0], [12 - s * cx, s * cy], [s * cx, s * cy]];
      const degs = [phi, phi, 180 - phi, 180 - phi];
      return {
        key: K(2, phi, ask), figure: { ...angleFigure(pts, degs, ask, [0, ask]), h: 20 },
        body: [`Húrtrapéz.  ${GREEK[ask]} = `, blank(2)], answer: [`${GREEK[ask]} = ${degs[ask]}°`],
      };
    },
  },
  {
    id: 'w9-transzformacio', grade: 9, group: G_QUAD, title: 'Transzformációk koordinátákkal', instruction: 'Add meg a képpont koordinátáit!',
    gen: (rng) => {
      const x = nz(rng, -6, 6);
      const y = nz(rng, -6, 6);
      const form = ri(rng, 0, 4);
      const [a, b] = [nz(rng, -5, 5), nz(rng, -5, 5)];
      const ops: [string, number, number][] = [
        ['tükrözés az x tengelyre', x, -y],
        ['tükrözés az y tengelyre', -x, y],
        ['tükrözés az origóra', -x, -y],
        [`eltolás a v(${num(a)}; ${num(b)}) vektorral`, x + a, y + b],
        ['forgatás az origó körül +90°-kal', -y, x],
      ];
      const [text, nx, ny] = ops[form];
      return {
        key: K(form, x, y, form === 3 ? K(a, b) : ''),
        body: [`P(${num(x)}; ${num(y)}), ${text}: `, blank(3)],
        answer: [`P'(${num(nx)}; ${num(ny)})`],
      };
    },
  },
];
