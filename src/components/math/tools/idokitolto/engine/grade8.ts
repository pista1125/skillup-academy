/**
 * 8. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * A fájl elején álló segédeket (polinom-írás, előjeles tört, hatvány) a 9. osztályos
 * típusok is használják.
 */
import type { Inline, MNode } from '@/lib/vectorPdf/types';
import type { Figure, PolygonFigure, Rng, Task, TaskType } from './types';
import { MINUS, blank, frac, gcd, num, par, pick, ri, shuffle } from './util';

// ─── Közös segédek (a 9. osztály is használja) ─────────────────────────────
export const K = (...parts: (string | number)[]) => parts.join('|');

/** Kifejezés = ___ alak; a ' = ' külön elem, hogy a teszt szét tudja vágni. */
export const eqTask = (expr: Inline, answer: Inline, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [...expr, ' = ', blank(w)],
  answer,
});

/** Nem nulla egész a megadott határok között. */
export function nz(rng: Rng, min: number, max: number): number {
  let v = 0;
  while (v === 0) v = ri(rng, min, max);
  return v;
}

/** Egy tag abszolút értékkel: az 1-es együttható betű előtt elmarad. */
export const termAbs = (c: number, v: string) => (v && Math.abs(c) === 1 ? '' : num(Math.abs(c))) + v;

/** Előjeles tag önállóan (pl. „−3x”, „x”). */
export const term = (c: number, v: string) => (c < 0 ? MINUS : '') + termAbs(c, v);

/** Többtagú kifejezés a tagok sorrendjében; a nulla együtthatós tag kimarad. */
export function poly(terms: [number, string][]): string {
  let out = '';
  for (const [c, v] of terms) {
    if (c === 0) continue;
    const sign = out === '' ? (c < 0 ? MINUS : '') : c < 0 ? ` ${MINUS} ` : ' + ';
    out += sign + termAbs(c, v);
  }
  return out || '0';
}

/** Előjeles, egyszerűsített tört (egész, ha a nevező 1). */
export function sfrac(n: number, d: number): Inline {
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(Math.abs(n), d) || 1;
  const [p, q] = [n / g, d / g];
  if (q === 1) return [num(p)];
  return p < 0 ? [MINUS, frac(-p, q)] : [frac(p, q)];
}

export const sup = (base: string | Inline, exp: string | number | Inline): MNode => ({
  t: 'sup',
  base: typeof base === 'string' ? [base] : base,
  exp: typeof exp === 'object' ? exp : [typeof exp === 'number' ? num(exp) : exp],
});

export const sqrt = (of: string | Inline): MNode => ({ t: 'sqrt', of: typeof of === 'string' ? [of] : of });
export const sub = (base: string, s: string | number): MNode => ({ t: 'sub', base: [base], sub: [String(s)] });

/** Egytagú kifejezés: együttható és betű hatványa (pl. 12a³ → ['12', a^3]). */
export function mono(c: number, v: string, e: number): Inline {
  const coef = (c < 0 ? MINUS : '') + (Math.abs(c) === 1 ? '' : num(Math.abs(c)));
  return [coef, e === 1 ? v : sup(v, e)];
}

/** Egyenlet utáni kitöltendő rész; a teszt ezen az elemen vágja ketté a feladatot. */
export const SOL = ',   x = ';
export const equation = (lhs: Inline | string, rhs: Inline | string, x: number): Pick<Task, 'body' | 'answer'> => ({
  body: [...(typeof lhs === 'string' ? [lhs] : lhs), ' = ', ...(typeof rhs === 'string' ? [rhs] : rhs), SOL, blank(2)],
  answer: [`x = ${num(x)}`],
});

/** Az a(x + p) alakú szorzat írása: „3(x − 2)”, „−2(x + 5)”. */
export const timesParen = (k: number, inner: string) => `${k < 0 ? MINUS : ''}${Math.abs(k) === 1 ? '' : num(Math.abs(k))}(${inner})`;

/** Egy szöveges tag előjellel a kifejezés folytatásaként: „ + 4x”, „ − 7”. */
export const signed = (c: number, v = '') => (c < 0 ? ` ${MINUS} ` : ' + ') + termAbs(c, v);

const rad = (deg: number) => (deg * Math.PI) / 180;

// ─── 8. osztály saját segédei ─────────────────────────────────────────────
const TRIPLES: [number, number, number][] = [
  [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [15, 20, 25],
  [10, 24, 26], [20, 21, 29], [12, 9, 15], [30, 40, 50], [1.5, 2, 2.5], [0.6, 0.8, 1], [4.5, 6, 7.5],
];
const LEN_UNITS = ['cm', 'cm', 'm', 'dm', 'mm'];

/** Derékszögű háromszög: a derékszög a 0. csúcsnál, a befogók a tengelyeken. */
function rightTriangle(a: number, b: number, labels: [Inline, Inline, Inline]): PolygonFigure {
  return {
    kind: 'polygon',
    pts: [[0, 0], [a, 0], [0, b]],
    sides: [{ i: 0, text: labels[0] }, { i: 1, text: labels[1] }, { i: 2, text: labels[2] }],
    angles: [{ i: 0, right: true }],
    vertices: [{ i: 0, name: 'C' }, { i: 1, name: 'A' }, { i: 2, name: 'B' }],
  };
}

const DICE_EVENTS: [string, string, number][] = [
  ['paros', 'páros számot', 3], ['paratlan', 'páratlan számot', 3], ['hatos', '6-ost', 1], ['egyes', '1-est', 1],
  ['prim', 'prímszámot', 3], ['nagyobb4', '4-nél nagyobbat', 2], ['oszt3', '3-mal oszthatót', 2],
  ['legalabb2', 'legalább 2-t', 5], ['legfeljebb4', 'legfeljebb 4-et', 4], ['kisebb3', '3-nál kisebbet', 2],
];

const G_ALG = 'Algebrai kifejezések';
const G_POW = 'Hatványozás, normálalak';
const G_ROOT = 'Négyzetgyök';
const G_EQ = 'Egyenletek, egyenlőtlenségek';
const G_FUN = 'Függvények, arányosság';
const G_SEQ = 'Sorozatok';
const G_STAT = 'Statisztika, valószínűség';
const G_PYT = 'Pitagorasz-tétel, hasonlóság';
const G_SOLID = 'Testek';

export const GRADE8: TaskType[] = [
  // ─── Algebrai kifejezések ──────────────────────────────────────────────
  {
    id: 'w8-osszevonas', grade: 8, group: G_ALG, title: 'Összevonás', instruction: 'Vond össze!',
    gen: (rng) => {
      const [u, v] = pick(rng, [['a', 'b'], ['x', 'y'], ['x²', 'x'], ['a', 'ab'], ['p', 'q'], ['m', 'n']] as const);
      const c = [ri(rng, 2, 9), nz(rng, -9, 9), nz(rng, -9, 9), nz(rng, -9, 9)];
      const raw: [number, string][] = [[c[0], u], [c[1], v], [c[2], u], [c[3], v]];
      const order = rng() < 0.5 ? raw : [raw[0], raw[2], raw[1], raw[3]];
      const expr = poly(order);
      return { key: expr, ...eqTask([expr], [poly([[c[0] + c[2], u], [c[1] + c[3], v]])], 4) };
    },
  },
  {
    id: 'w8-zarojel', grade: 8, group: G_ALG, title: 'Zárójelfelbontás', instruction: 'Bontsd fel a zárójelet!',
    gen: (rng) => {
      const z = pick(rng, ['x', 'a', 'y']);
      const form = ri(rng, 0, 2);
      const k = ri(rng, 2, 6) * (rng() < 0.35 ? -1 : 1);
      const p = ri(rng, 1, 5);
      const q = nz(rng, -9, 9);
      const inner = poly([[p, z], [q, '']]);
      if (form === 0) {
        const expr = timesParen(k, inner);
        return { key: expr, ...eqTask([expr], [poly([[k * p, z], [k * q, '']])], 4) };
      }
      if (form === 1) {
        const r = nz(rng, -6, 6);
        const expr = timesParen(k, inner) + signed(r, z);
        return { key: expr, ...eqTask([expr], [poly([[k * p + r, z], [k * q, '']])], 4) };
      }
      const a = ri(rng, 2, 9);
      const expr = `${termAbs(a, z)} ${MINUS} (${inner})`;
      return { key: expr, ...eqTask([expr], [poly([[a - p, z], [-q, '']])], 4) };
    },
  },
  {
    id: 'w8-kiemeles', grade: 8, group: G_ALG, title: 'Szorzattá alakítás kiemeléssel', instruction: 'Emeld ki a közös tényezőt!',
    gen: (rng) => {
      const z = pick(rng, ['x', 'a', 'y', 'b']);
      const form = ri(rng, 0, 2);
      const g = ri(rng, 2, 9);
      const p = ri(rng, 1, 6);
      let q = nz(rng, -9, 9);
      while (gcd(p, Math.abs(q)) !== 1) q = nz(rng, -9, 9);
      const inner = poly([[p, z], [q, '']]);
      if (form === 0) {
        const lhs = poly([[g * p, z], [g * q, '']]);
        return { key: K(0, lhs), body: [lhs, ' = ', `${g}(`, blank(3.4), ')'], answer: [inner] };
      }
      if (form === 1) {
        const h = ri(rng, 1, 5);
        const lhs = poly([[h * p, `${z}²`], [h * q, z]]);
        return { key: K(1, lhs), body: [lhs, ' = ', `${termAbs(h, z)}(`, blank(3.4), ')'], answer: [inner] };
      }
      const lhs = poly([[g * p, z], [g * q, '']]);
      return { key: K(2, lhs), ...eqTask([lhs], [`${g}(${inner})`], 4.4) };
    },
  },
  {
    id: 'w8-nevezetes', grade: 8, group: G_ALG, title: 'Nevezetes szorzatok', instruction: 'Bontsd fel a zárójelet!',
    gen: (rng) => {
      const z = pick(rng, ['x', 'a', 'y']);
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const q = nz(rng, -9, 9);
        const expr = `(${poly([[1, z], [q, '']])})²`;
        return { key: expr, ...eqTask([expr], [poly([[1, `${z}²`], [2 * q, z], [q * q, '']])], 5) };
      }
      if (form === 1) {
        const p = ri(rng, 2, 3);
        const q = nz(rng, -5, 5);
        const expr = `(${poly([[p, z], [q, '']])})²`;
        return { key: expr, ...eqTask([expr], [poly([[p * p, `${z}²`], [2 * p * q, z], [q * q, '']])], 5) };
      }
      if (form === 2) {
        const q = ri(rng, 1, 9);
        const [f1, f2] = shuffle(rng, [`(${z} + ${q})`, `(${z} ${MINUS} ${q})`]);
        const expr = f1 + f2;
        return { key: expr, ...eqTask([expr], [poly([[1, `${z}²`], [-q * q, '']])], 4) };
      }
      const q = nz(rng, -3, 3);
      const expr = `(${poly([[1, 'a'], [q, 'b']])})²`;
      return { key: expr, ...eqTask([expr], [poly([[1, 'a²'], [2 * q, 'ab'], [q * q, 'b²']])], 5) };
    },
  },
  {
    id: 'w8-helyettesites', grade: 8, group: G_ALG, title: 'Helyettesítési érték', instruction: 'Számítsd ki az értékét!',
    gen: (rng) => {
      const x = nz(rng, -5, 5);
      const y = nz(rng, -5, 5);
      const form = ri(rng, 0, 2);
      let expr: string;
      let val: number;
      let cond: string;
      if (form === 0) {
        const [a, b, c] = [nz(rng, -6, 6), nz(rng, -6, 6), ri(rng, -9, 9)];
        expr = poly([[a, 'x'], [b, 'y'], [c, '']]);
        val = a * x + b * y + c;
        cond = `x = ${num(x)}, y = ${num(y)}`;
      } else if (form === 1) {
        const c = nz(rng, -6, 6);
        expr = poly([[1, 'x²'], [c, 'x']]);
        val = x * x + c * x;
        cond = `x = ${num(x)}`;
      } else {
        const [a, c] = [nz(rng, -4, 4), nz(rng, -9, 9)];
        expr = poly([[a, 'xy'], [c, '']]);
        val = a * x * y + c;
        cond = `x = ${num(x)}, y = ${num(y)}`;
      }
      return { key: K(expr, cond), body: [expr, ' = ', blank(2), `,  ha ${cond}`], answer: [num(val)] };
    },
  },
  {
    id: 'w8-egytagu', grade: 8, group: G_ALG, title: 'Egytagú kifejezések szorzása, osztása',
    gen: (rng) => {
      const z = pick(rng, ['a', 'x', 'y', 'b']);
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const [a, b, m, n] = [ri(rng, 2, 7), ri(rng, 2, 7), ri(rng, 1, 3), ri(rng, 1, 3)];
        const expr: Inline = [...mono(a, z, m), ' · ', ...mono(b, z, n)];
        return { key: K(0, a, b, m, n, z), ...eqTask(expr, mono(a * b, z, m + n), 2.6) };
      }
      if (form === 1) {
        const [a, b] = [nz(rng, -6, 6), nz(rng, -6, 6)];
        const second: Inline = b < 0 ? ['(', ...mono(b, 'y', 1), ')'] : mono(b, 'y', 1);
        const expr: Inline = [...mono(a, 'x', 1), ' · ', ...second];
        return { key: K(1, a, b), ...eqTask(expr, [`${a * b < 0 ? MINUS : ''}${num(Math.abs(a * b))}xy`], 2.6) };
      }
      if (form === 2) {
        const [b, q, n] = [ri(rng, 2, 6), ri(rng, 2, 6), ri(rng, 1, 3)];
        const m = n + ri(rng, 1, 3);
        const expr: Inline = [...mono(b * q, z, m), ' : ', ...mono(b, z, n)];
        return { key: K(2, b, q, m, n, z), ...eqTask(expr, mono(q, z, m - n), 2.6) };
      }
      const [c, e] = [pick(rng, [2, 3, 4, 5, -2, -3, -4, -5]), ri(rng, 2, 3)];
      return { key: K(3, c, e, z), ...eqTask([sup(`(${term(c, z)})`, e)], mono(c ** e, z, e), 2.6) };
    },
  },

  // ─── Hatványozás, normálalak ───────────────────────────────────────────
  {
    id: 'w8-hatvany-ertek', grade: 8, group: G_POW, title: 'Hatványok értéke',
    gen: (rng) => {
      const form = ri(rng, 0, 6);
      if (form === 5) {
        const [p, q] = pick(rng, [[1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 2], [1, 5]] as const);
        const e = ri(rng, 2, 3);
        return { key: K(5, p, q, e), ...eqTask([sup(['(', frac(p, q), ')'], e)], sfrac(p ** e, q ** e), 2.4) };
      }
      const [b, e] =
        form === 0 ? [2, ri(rng, 2, 10)]
          : form === 1 ? (() => { const b = pick(rng, [3, 4, 5]); return [b, ri(rng, 2, b === 3 ? 5 : 4)]; })()
            : form === 2 ? [10, ri(rng, 2, 7)]
              : form === 3 ? (() => { const b = pick(rng, [-2, -3]); return [b, ri(rng, 2, b === -2 ? 6 : 4)]; })()
                : form === 4 ? [-1, ri(rng, 3, 20)]
                  : [ri(rng, 2, 12), ri(rng, 0, 1)];
      return { key: K(b, e), ...eqTask([sup(par(b), e)], [num(b ** e)], 3) };
    },
  },
  {
    id: 'w8-hatvany-azonossag', grade: 8, group: G_POW, title: 'Hatványazonosságok', instruction: 'Melyik szám kerül a négyzetbe?',
    gen: (rng) => {
      const z = pick(rng, ['a', 'x', 'b', 'y']);
      const form = ri(rng, 0, 3);
      const box = sup(z, [{ t: 'blank', box: true }]);
      const m = ri(rng, 2, 9);
      const n = ri(rng, 2, 9);
      if (form === 0) return { key: K(0, z, m, n), body: [sup(z, m), ' · ', sup(z, n), ' = ', box], answer: [num(m + n)] };
      if (form === 1) {
        const [hi, lo] = m > n ? [m, n] : [m + n, n];
        return { key: K(1, z, hi, lo), body: [sup(z, hi), ' : ', sup(z, lo), ' = ', box], answer: [num(hi - lo)] };
      }
      if (form === 2) {
        const [p, q] = [ri(rng, 2, 5), ri(rng, 2, 4)];
        return { key: K(2, z, p, q), body: [sup(['(', sup(z, p), ')'], q), ' = ', box], answer: [num(p * q)] };
      }
      const k = m + ri(rng, 2, 8);
      return { key: K(3, z, m, k), body: [sup(z, m), ' · ', box, ' = ', sup(z, k)], answer: [num(k - m)] };
    },
  },
  {
    id: 'w8-hatvany-szam', grade: 8, group: G_POW, title: 'Számolj ügyesen hatványokkal!',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      if (form === 0) {
        const b = pick(rng, [2, 3, 5, 10]);
        const n = ri(rng, 1, b === 2 ? 5 : 3);
        const m = n + ri(rng, 2, 6);
        return { key: K(0, b, m, n), ...eqTask([sup(String(b), m), ' : ', sup(String(b), n)], [num(b ** (m - n))], 3) };
      }
      if (form === 1) {
        const n = ri(rng, 2, 5);
        const [p, q] = shuffle(rng, ['2', '5']);
        return { key: K(1, p, n), ...eqTask([sup(p, n), ' · ', sup(q, n)], [num(10 ** n)], 3.4) };
      }
      if (form === 2) {
        const [b, p, q] = [pick(rng, [2, 3, 10]), ri(rng, 2, 3), 2];
        return { key: K(2, b, p, q), ...eqTask([sup(['(', sup(String(b), p), ')'], q)], [num(b ** (p * q))], 3.4) };
      }
      if (form === 3) {
        const [a, b] = pick(rng, [[6, 2], [6, 3], [10, 2], [10, 5], [15, 5], [12, 4], [20, 10]] as const);
        const n = ri(rng, 2, 3);
        return { key: K(3, a, b, n), ...eqTask([sup(String(a), n), ' : ', sup(String(b), n)], [num((a / b) ** n)], 3) };
      }
      const n = ri(rng, 3, 9);
      return { key: K(4, n), ...eqTask([sup('2', n), ' + ', sup('2', n)], [sup('2', n + 1)], 2.4) };
    },
  },
  {
    id: 'w8-normalalak', grade: 8, group: G_POW, title: 'Írd normálalakba!',
    gen: (rng) => {
      const kind = ri(rng, 0, 2);
      const m = kind === 0 ? ri(rng, 1, 9) : kind === 1 ? ri(rng, 11, 99) / 10 : ri(rng, 101, 999) / 100;
      const e = ri(rng, 3, 8);
      const n = Math.round(m * 10 ** e);
      return { key: K(n), ...eqTask([num(n)], [num(m), ' · ', sup('10', e)], 5) };
    },
  },
  {
    id: 'w8-normalalakbol', grade: 8, group: G_POW, title: 'Normálalakból számmá',
    gen: (rng) => {
      const m = rng() < 0.4 ? ri(rng, 1, 9) : ri(rng, 11, 99) / 10;
      const e = ri(rng, 2, 6);
      return { key: K(m, e), ...eqTask([num(m), ' · ', sup('10', e)], [num(Math.round(m * 10 ** e))], 4.4) };
    },
  },
  {
    id: 'w8-negyzet', grade: 8, group: G_POW, title: 'Négyzetre emelés',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) { const n = ri(rng, 11, 25); return { key: K(0, n), ...eqTask([`${n}²`], [num(n * n)]) }; }
      if (form === 1) { const n = ri(rng, 2, 15); return { key: K(1, n), ...eqTask([`(${num(-n)})²`], [num(n * n)]) }; }
      if (form === 2) { const n = ri(rng, 2, 15); return { key: K(2, n), ...eqTask([`${MINUS}${n}²`], [num(-n * n)]) }; }
      const d = pick(rng, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5, 2.5]);
      return { key: K(3, d), ...eqTask([`${num(d)}²`], [num(d * d)]) };
    },
  },

  // ─── Négyzetgyök ───────────────────────────────────────────────────────
  {
    id: 'w8-gyok', grade: 8, group: G_ROOT, title: 'Négyzetgyök',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) { const n = pick(rng, [...Array.from({ length: 19 }, (_, i) => i + 2), 30, 40, 50, 100]); return { key: K(0, n), ...eqTask([sqrt(num(n * n))], [num(n)]) }; }
      if (form === 1) { const d = ri(rng, 1, 9); return { key: K(1, d), ...eqTask([sqrt(num((d * d) / 100))], [num(d / 10)]) }; }
      if (form === 2) {
        const q = ri(rng, 2, 10);
        let p = ri(rng, 1, q - 1);
        while (gcd(p, q) !== 1) p = ri(rng, 1, q - 1);
        return { key: K(2, p, q), ...eqTask([sqrt([frac(p * p, q * q)])], [frac(p, q)]) };
      }
      const n = ri(rng, 11, 19);
      return { key: K(3, n), ...eqTask([sqrt(num((n * n) / 100))], [num(n / 10)]) };
    },
  },
  {
    id: 'w8-gyok-becsles', grade: 8, group: G_ROOT, title: 'Két egész szám közé', instruction: 'Melyik két egész szám közé esik?',
    gen: (rng) => {
      let n = ri(rng, 2, 200);
      while (Number.isInteger(Math.sqrt(n))) n = ri(rng, 2, 200);
      const k = Math.floor(Math.sqrt(n));
      return { key: K(n), body: [blank(1.6), ' < ', sqrt(num(n)), ' < ', blank(1.6)], answer: [`${k} < `, sqrt(num(n)), ` < ${k + 1}`] };
    },
  },
  {
    id: 'w8-gyok-muvelet', grade: 8, group: G_ROOT, title: 'Műveletek gyökökkel',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      if (form === 0) {
        const [a, b] = [ri(rng, 1, 12), ri(rng, 1, 12)];
        const op = pick(rng, ['+', '·', MINUS]);
        const val = op === '+' ? a + b : op === '·' ? a * b : a - b;
        return { key: K(0, a, b, op), ...eqTask([sqrt(num(a * a)), ` ${op} `, sqrt(num(b * b))], [num(val)]) };
      }
      if (form === 1) {
        const [a, b] = [ri(rng, 2, 5), ri(rng, 2, 5)];
        return { key: K(1, a, b), ...eqTask([sqrt(`${a * a} · ${b * b}`)], [num(a * b)]) };
      }
      const p = pick(rng, [2, 3, 5, 6, 7]);
      const q = ri(rng, 2, 4);
      if (form === 2) return { key: K(2, p, q), ...eqTask([sqrt(num(p)), ' · ', sqrt(num(p * q * q))], [num(p * q)]) };
      if (form === 3) return { key: K(3, p, q), ...eqTask([sqrt(num(p * q * q)), ' : ', sqrt(num(p))], [num(q)]) };
      const [a, b, c] = pick(rng, TRIPLES.filter((t) => Number.isInteger(t[0]) && t[2] <= 30));
      return { key: K(4, a, b), ...eqTask([sqrt(`${a}² + ${b}²`)], [num(c)]) };
    },
  },

  // ─── Egyenletek, egyenlőtlenségek ──────────────────────────────────────
  {
    id: 'w8-egyenlet-egyszeru', grade: 8, group: G_EQ, title: 'Egyszerű egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const x = nz(rng, -9, 12);
      const a = ri(rng, 2, 9);
      const b = nz(rng, -20, 20);
      const xFirst = rng() < 0.7;
      const lhs = xFirst ? poly([[a, 'x'], [b, '']]) : poly([[b, ''], [-a, 'x']]);
      const val = xFirst ? a * x + b : b - a * x;
      return { key: lhs + num(val), ...equation(lhs, num(val), x) };
    },
  },
  {
    id: 'w8-egyenlet-ketoldali', grade: 8, group: G_EQ, title: 'Ismeretlen mindkét oldalon', instruction: 'Oldd meg!',
    gen: (rng) => {
      const x = nz(rng, -8, 10);
      const a = ri(rng, 1, 9);
      let c = ri(rng, 1, 9);
      while (c === a) c = ri(rng, 1, 9);
      const b = nz(rng, -15, 15);
      const d = a * x + b - c * x;
      const lhs = poly([[a, 'x'], [b, '']]);
      const rhs = poly([[c, 'x'], [d, '']]);
      return { key: K(lhs, rhs), ...equation(lhs, rhs, x) };
    },
  },
  {
    id: 'w8-egyenlet-zarojel', grade: 8, group: G_EQ, title: 'Zárójeles egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const x = nz(rng, -6, 9);
      const form = ri(rng, 0, 2);
      const k = ri(rng, 2, 5);
      const p = nz(rng, -6, 6);
      const left = timesParen(k, poly([[1, 'x'], [p, '']]));
      if (form === 0) {
        let c = ri(rng, 1, 7);
        while (c === k) c = ri(rng, 1, 7);
        const d = k * (x + p) - c * x;
        const rhs = poly([[c, 'x'], [d, '']]);
        return { key: K(left, rhs), ...equation(left, rhs, x) };
      }
      if (form === 1) {
        let m = nz(rng, -6, 6);
        while (m === -k) m = nz(rng, -6, 6);
        const lhs = left + signed(m, 'x');
        const r = k * (x + p) + m * x;
        return { key: K(lhs, r), ...equation(lhs, num(r), x) };
      }
      let m = ri(rng, 2, 5);
      while (m === k) m = ri(rng, 2, 5);
      const q = nz(rng, -6, 6);
      const lhs = `${left} ${MINUS} ${timesParen(m, poly([[1, 'x'], [q, '']]))}`;
      const r = k * (x + p) - m * (x + q);
      return { key: K(lhs, r), ...equation(lhs, num(r), x) };
    },
  },
  {
    id: 'w8-egyenlet-tortes', grade: 8, group: G_EQ, title: 'Törtes egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const a = ri(rng, 2, 6);
        const t = nz(rng, -5, 9);
        const b = nz(rng, -9, 9);
        return { key: K(0, a, t, b), ...equation([frac('x', a), signed(b)], num(t + b), a * t) };
      }
      if (form === 1) {
        const a = ri(rng, 2, 6);
        const c = nz(rng, -6, 9);
        const p = nz(rng, -9, 9);
        return { key: K(1, a, c, p), ...equation([frac(poly([[1, 'x'], [p, '']]), a)], num(c), a * c - p) };
      }
      const [a, b] = pick(rng, [[2, 3], [2, 4], [3, 4], [2, 5], [3, 6], [4, 6], [2, 6], [3, 5]] as const);
      const l = (a * b) / gcd(a, b);
      const t = nz(rng, -3, 4);
      const x = l * t;
      const c = x / a - x / b;
      return { key: K(2, a, b, t), ...equation([frac('x', a)], [frac('x', b), signed(c)], x) };
    },
  },
  {
    id: 'w8-egyenlotlenseg', grade: 8, group: G_EQ, title: 'Egyenlőtlenségek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const a = nz(rng, -5, 5);
      const x0 = ri(rng, -8, 8);
      const b = nz(rng, -12, 12);
      const op = pick(rng, ['<', '>', '≤', '≥'] as const);
      const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' } as const;
      const lhs = poly([[a, 'x'], [b, '']]);
      const ineq = `${lhs} ${op} ${num(a * x0 + b)}`;
      return { key: ineq, body: [ineq, ',   ', blank(3)], answer: [`x ${a < 0 ? flip[op] : op} ${num(x0)}`] };
    },
  },

  // ─── Függvények, arányosság ────────────────────────────────────────────
  {
    id: 'w8-fv-helyettesites', grade: 8, group: G_FUN, title: 'Függvényérték',
    gen: (rng) => {
      const f = pick(rng, ['f', 'g', 'h']);
      const m = nz(rng, -5, 5);
      const b = ri(rng, -9, 9);
      const x = ri(rng, -5, 6);
      const rule = poly([[m, 'x'], [b, '']]);
      return { key: K(rule, x), body: [`${f}(x) = ${rule}`, ',   ', `${f}(${num(x)})`, ' = ', blank(2)], answer: [num(m * x + b)] };
    },
  },
  {
    id: 'w8-linfv-leolvasas', grade: 8, group: G_FUN, title: 'Meredekség és tengelymetszet', instruction: 'Olvasd le a grafikonról!',
    gen: (rng) => {
      const [mn, md] = pick(rng, [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2]] as const);
      const b = ri(rng, -3, 3);
      const figure: Figure = { kind: 'coords', x: [-4, 4], y: [-4, 4], lines: [{ m: mn / md, b }] };
      return {
        key: K(mn, md, b), figure,
        body: ['m = ', blank(2), ',   b = ', blank(2)],
        answer: ['m = ', ...sfrac(mn, md), `,   b = ${num(b)}`],
      };
    },
  },
  {
    id: 'w8-linfv-pont', grade: 8, group: G_FUN, title: 'Rajta van a pont a grafikonon?', instruction: 'Válaszolj: igen vagy nem!',
    gen: (rng) => {
      const m = nz(rng, -3, 3);
      const b = ri(rng, -5, 5);
      const px = ri(rng, -4, 5);
      const on = rng() < 0.5;
      const py = m * px + b + (on ? 0 : nz(rng, -3, 3));
      const rule = poly([[m, 'x'], [b, '']]);
      return {
        key: K(rule, px, py),
        body: [`f(x) = ${rule};  P(${num(px)}; ${num(py)}) rajta van? `, blank(2)],
        answer: [on ? 'igen' : 'nem'],
      };
    },
  },
  {
    id: 'w8-aranyossag', grade: 8, group: G_FUN, title: 'Egyenes és fordított arányosság',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const [item, prices] = pick(rng, [
          ['füzet', [180, 250, 320, 450]], ['kifli', [60, 80, 90, 120]], ['kg alma', [350, 400, 450, 600]], ['jegy', [500, 800, 1200, 1500]],
        ] as const);
        const p = pick(rng, prices);
        const a = ri(rng, 2, 6);
        let b = ri(rng, 2, 9);
        while (b === a) b = ri(rng, 2, 9);
        return { key: K('e', item, p, a, b), body: [`${a} ${item} ${num(a * p)} Ft, ${b} ${item}: `, blank(2.6), ' Ft'], answer: [`${num(b * p)} Ft`] };
      }
      if (form === 1) {
        const n = pick(rng, [2, 3, 4, 5, 6, 8]);
        let m = pick(rng, [2, 3, 4, 5, 6, 8]);
        while (m === n) m = pick(rng, [2, 3, 4, 5, 6, 8]);
        const T = ((n * m) / gcd(n, m)) * ri(rng, 1, 3);
        return { key: K('f', n, m, T), body: [`${n} munkás ${T / n} nap, ${m} munkás: `, blank(2), ' nap'], answer: [`${num(T / m)} nap`] };
      }
      let v1 = 0, v2 = 0, t1 = 0;
      do {
        [v1, v2] = [pick(rng, [40, 50, 60, 80, 90, 100, 120]), pick(rng, [40, 50, 60, 80, 90, 100, 120])];
        t1 = ri(rng, 1, 6);
      } while (v1 === v2 || (v1 * t1) % v2 !== 0);
      return { key: K('s', v1, v2, t1), body: [`${v1} km/h-val ${t1} óra, ${v2} km/h-val: `, blank(2), ' óra'], answer: [`${num((v1 * t1) / v2)} óra`] };
    },
  },

  // ─── Sorozatok ─────────────────────────────────────────────────────────
  {
    id: 'w8-sorozat-kovetkezo', grade: 8, group: G_SEQ, title: 'Folytasd a sorozatot!', instruction: 'Mi a következő tag?',
    gen: (rng) => {
      let terms: number[];
      if (rng() < 0.65) {
        const a = ri(rng, -10, 20);
        const d = nz(rng, -9, 9);
        terms = [0, 1, 2, 3, 4].map((i) => a + i * d);
      } else {
        const a = nz(rng, -5, 5);
        const q = pick(rng, [2, 3, -2, -3]);
        terms = [0, 1, 2, 3, 4].map((i) => a * q ** i);
      }
      const shown = terms.slice(0, 4).map(num).join('; ');
      return { key: shown, body: [`${shown}; `, blank(2)], answer: [num(terms[4])] };
    },
  },
  {
    id: 'w8-sorozat-nedik', grade: 8, group: G_SEQ, title: 'Számtani sorozat n-edik tagja',
    gen: (rng) => {
      const a1 = ri(rng, -10, 15);
      const d = nz(rng, -6, 9);
      const n = ri(rng, 5, 20);
      return {
        key: K(a1, d, n),
        body: [sub('a', 1), ` = ${num(a1)},  d = ${num(d)},  `, sub('a', n), ' = ', blank(2)],
        answer: [num(a1 + (n - 1) * d)],
      };
    },
  },
  {
    id: 'w8-sorozat-keplet', grade: 8, group: G_SEQ, title: 'Sorozat tagja képletből',
    gen: (rng) => {
      const k = ri(rng, 2, 12);
      let rule: string;
      let val: number;
      if (rng() < 0.7) {
        const [p, q] = [nz(rng, -5, 6), ri(rng, -9, 9)];
        rule = poly([[p, 'n'], [q, '']]);
        val = p * k + q;
      } else {
        const q = nz(rng, -5, 5);
        rule = poly([[1, 'n²'], [q, '']]);
        val = k * k + q;
      }
      return { key: K(rule, k), body: [sub('a', 'n'), ` = ${rule},  `, sub('a', k), ' = ', blank(2)], answer: [num(val)] };
    },
  },

  // ─── Statisztika, valószínűség ─────────────────────────────────────────
  {
    id: 'w8-atlag', grade: 8, group: G_STAT, title: 'Átlag, medián, módusz',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      let xs: number[];
      let label: string;
      let val: number;
      if (form === 0) {
        const n = ri(rng, 4, 5);
        const mean = ri(rng, 3, 15);
        do {
          xs = Array.from({ length: n - 1 }, () => ri(rng, 1, 20));
          xs.push(mean * n - xs.reduce((s, v) => s + v, 0));
        } while (xs[n - 1] < 1 || xs[n - 1] > 25);
        label = 'átlaga';
        val = mean;
      } else if (form === 1) {
        const n = pick(rng, [5, 7]);
        xs = Array.from({ length: n }, () => ri(rng, 1, 30));
        label = 'mediánja';
        val = [...xs].sort((p, q) => p - q)[(n - 1) / 2];
      } else {
        const mode = ri(rng, 1, 12);
        const others = shuffle(rng, Array.from({ length: 12 }, (_, i) => i + 1).filter((v) => v !== mode)).slice(0, 3);
        xs = shuffle(rng, [mode, mode, ...others]);
        label = 'módusza';
        val = mode;
      }
      const list = xs.map(num).join('; ');
      return { key: K(form, list), body: [`${list} ${label}: `, blank(2)], answer: [num(val)] };
    },
  },
  {
    id: 'w8-valoszinuseg', grade: 8, group: G_STAT, title: 'Valószínűség', instruction: 'Add meg törtként!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const [id, text, k] = pick(rng, DICE_EVENTS);
        return { key: K('k', id), body: [`Kockával ${text} dobunk: P = `, blank(2)], answer: sfrac(k, 6) };
      }
      if (form === 1) {
        const [r, b] = [ri(rng, 1, 9), ri(rng, 1, 9)];
        const red = rng() < 0.5;
        return { key: K('g', r, b, red ? 1 : 0), body: [`${r} piros, ${b} kék golyó. P(${red ? 'piros' : 'kék'}) = `, blank(2)], answer: sfrac(red ? r : b, r + b) };
      }
      const n = ri(rng, 10, 30);
      const [id, word, cnt] = pick(rng, [['paros', 'páros', Math.floor(n / 2)], ['oszt3', '3-mal osztható', Math.floor(n / 3)], ['oszt5', '5-tel osztható', Math.floor(n / 5)]] as const);
      return { key: K('c', id, n), body: [`Egy szám 1-től ${n}-ig: P(${word}) = `, blank(2)], answer: sfrac(cnt, n) };
    },
  },

  // ─── Pitagorasz-tétel, hasonlóság ──────────────────────────────────────
  {
    id: 'w8-pitagorasz-atfogo', grade: 8, group: G_PYT, title: 'Az átfogó kiszámítása',
    gen: (rng) => {
      const [p, q, c] = pick(rng, TRIPLES);
      const [a, b] = rng() < 0.5 ? [p, q] : [q, p];
      const u = pick(rng, LEN_UNITS);
      return {
        key: K(a, b, u),
        figure: rightTriangle(a, b, [[`${num(a)} ${u}`], ['c'], [`${num(b)} ${u}`]]),
        body: ['c = ', blank(2), ` ${u}`], answer: [`c = ${num(c)} ${u}`],
      };
    },
  },
  {
    id: 'w8-pitagorasz-befogo', grade: 8, group: G_PYT, title: 'A befogó kiszámítása',
    gen: (rng) => {
      const [p, q, c] = pick(rng, TRIPLES);
      const [a, b] = rng() < 0.5 ? [p, q] : [q, p];
      const u = pick(rng, LEN_UNITS);
      const askA = rng() < 0.5;
      return {
        key: K(a, b, u, askA ? 1 : 0),
        figure: rightTriangle(a, b, [askA ? ['x'] : [`${num(a)} ${u}`], [`${num(c)} ${u}`], askA ? [`${num(b)} ${u}`] : ['x']]),
        body: ['x = ', blank(2), ` ${u}`], answer: [`x = ${num(askA ? a : b)} ${u}`],
      };
    },
  },
  {
    id: 'w8-pitagorasz-megforditas', grade: 8, group: G_PYT, title: 'Derékszögű-e a háromszög?', instruction: 'Válaszolj: igen vagy nem!',
    gen: (rng) => {
      const [a, b, c] = pick(rng, TRIPLES.filter((t) => Number.isInteger(t[0]) && Number.isInteger(t[1])));
      const right = rng() < 0.5;
      let cc = right ? c : c + pick(rng, [-1, 1, 2]);
      if (cc >= a + b) cc = c - 1;
      const sides = shuffle(rng, [a, b, cc]).map(num).join('; ');
      return { key: K(sides), body: [`Oldalak: ${sides} cm. Derékszögű? `, blank(2)], answer: [right ? 'igen' : 'nem'] };
    },
  },
  {
    id: 'w8-teglalap-atlo', grade: 8, group: G_PYT, title: 'Téglalap átlója',
    gen: (rng) => {
      const [p, q, d] = pick(rng, TRIPLES.filter((t) => Math.max(t[0], t[1]) / Math.min(t[0], t[1]) < 3));
      const [a, b] = rng() < 0.5 ? [p, q] : [q, p];
      const u = pick(rng, LEN_UNITS);
      const figure: Figure = {
        kind: 'polygon', pts: [[0, 0], [a, 0], [a, b], [0, b]], h: 22,
        sides: [{ i: 0, text: [`${num(a)} ${u}`] }, { i: 1, text: [`${num(b)} ${u}`] }],
        angles: [{ i: 0, right: true }],
        extra: [{ from: [0, 0], to: [a, b], text: ['d'] }],
      };
      return { key: K(a, b, u), figure, body: ['d = ', blank(2), ` ${u}`], answer: [`d = ${num(d)} ${u}`] };
    },
  },
  {
    id: 'w8-hasonlosag', grade: 8, group: G_PYT, title: 'Hasonló alakzatok', instruction: 'λ a hasonlóság aránya.',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const l = pick(rng, [2, 3, 4, 5, 0.5, 1.5]);
      const u = pick(rng, ['cm', 'm', 'dm']);
      const base = l === 0.5 ? 2 * ri(rng, 2, 12) : l === 1.5 ? 2 * ri(rng, 1, 9) : ri(rng, 2, 15);
      const [name, unit, factor] = form === 0 ? ['a', u, l] : form === 1 ? ['K', u, l] : ['T', `${u}²`, l * l];
      const v = form === 2 && l === 1.5 ? 4 * ri(rng, 1, 6) : base;
      return {
        key: K(form, l, v, u),
        body: [`λ = ${num(l)},  ${name} = ${num(v)} ${unit},  ${name}' = `, blank(2), ` ${unit}`],
        answer: [`${name}' = ${num(v * factor)} ${unit}`],
      };
    },
  },

  // ─── Testek ────────────────────────────────────────────────────────────
  {
    id: 'w8-kocka', grade: 8, group: G_SOLID, title: 'A kocka felszíne, térfogata',
    gen: (rng) => {
      const a = ri(rng, 2, 12);
      const u = pick(rng, ['cm', 'cm', 'dm', 'm']);
      if (rng() < 0.5) return { key: K('A', a, u), body: [`Kocka, a = ${a} ${u}.  A = `, blank(2.6), ` ${u}²`], answer: [`A = ${num(6 * a * a)} ${u}²`] };
      return { key: K('V', a, u), body: [`Kocka, a = ${a} ${u}.  V = `, blank(2.6), ` ${u}³`], answer: [`V = ${num(a ** 3)} ${u}³`] };
    },
  },
  {
    id: 'w8-teglatest', grade: 8, group: G_SOLID, title: 'A téglatest felszíne, térfogata',
    gen: (rng) => {
      const [a, b, c] = shuffle(rng, [1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((p, q) => p - q);
      const u = pick(rng, ['cm', 'dm', 'm']);
      const dims = `${a} × ${b} × ${c} ${u}`;
      if (rng() < 0.5) return { key: K('A', dims), body: [`Téglatest: ${dims}.  A = `, blank(2.6), ` ${u}²`], answer: [`A = ${num(2 * (a * b + b * c + a * c))} ${u}²`] };
      return { key: K('V', dims), body: [`Téglatest: ${dims}.  V = `, blank(2.6), ` ${u}³`], answer: [`V = ${num(a * b * c)} ${u}³`] };
    },
  },
  {
    id: 'w8-henger', grade: 8, group: G_SOLID, title: 'A henger felszíne, térfogata', instruction: 'Az eredményt π-vel add meg!',
    gen: (rng) => {
      const r = ri(rng, 1, 6);
      const m = ri(rng, 2, 10);
      const round = (x: number) => num(Math.round(x * 10) / 10);
      if (rng() < 0.55) {
        const k = r * r * m;
        return { key: K('V', r, m), body: [`Henger: r = ${r} cm, m = ${m} cm.  V = `, blank(3), ' cm³'], answer: [`V = ${num(k)}π cm³ ≈ ${round(k * Math.PI)} cm³`] };
      }
      const k = 2 * r * (r + m);
      return { key: K('A', r, m), body: [`Henger: r = ${r} cm, m = ${m} cm.  A = `, blank(3), ' cm²'], answer: [`A = ${num(k)}π cm² ≈ ${round(k * Math.PI)} cm²`] };
    },
  },
];

/** Exportált segéd a 9. osztálynak: fokban megadott irányú egységvektor. */
export const dir = (deg: number): [number, number] => [Math.cos(rad(deg)), Math.sin(rad(deg))];
