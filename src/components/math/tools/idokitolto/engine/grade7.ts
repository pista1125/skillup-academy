/**
 * 7. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * Témakörök: racionális számok, hatványozás és oszthatóság, algebrai kifejezések,
 * egyenletek, százalékszámítás, arányosság és hozzárendelések, szögek és sokszögek,
 * területszámítás (kör is, π ≈ 3,14), statisztika és valószínűség.
 */
import type { Inline, MNode } from '@/lib/vectorPdf/types';
import type { CoordFigure, Figure, PolygonFigure, Task, TaskType } from './types';
import { BOX, MINUS, blank, frac, fracAnswer, gcd, num, par, pick, ri, shuffle } from './util';

const eq = (expr: Inline | string, answer: Inline | string | number, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [...(typeof expr === 'string' ? [expr] : expr), ' = ', blank(w)],
  answer: typeof answer === 'number' ? [num(answer)] : typeof answer === 'string' ? [answer] : answer,
});

const textKey = (parts: (string | number)[]) => parts.join('|');
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const list = (xs: number[]) => xs.map(num).join('; ');
const signed = (rng: () => number, x: number, pNeg = 0.5) => (rng() < pNeg ? -x : x);
const sup = (base: Inline | string, exp: Inline | string | number): MNode => ({
  t: 'sup', base: typeof base === 'string' ? [base] : base, exp: typeof exp === 'number' ? [String(exp)] : typeof exp === 'string' ? [exp] : exp,
});
const PI = 3.14;

/** Előjeles tört egyszerűsítve (egész szám esetén egészként), eredménynek. */
function sfrac(n: number, d: number): Inline {
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d) || 1;
  const [rn, rd] = [n / g, d / g];
  if (rd === 1) return [num(rn)];
  return rn < 0 ? [MINUS, frac(-rn, rd)] : [frac(rn, rd)];
}

/** Előjeles tört műveletben: negatívan zárójelbe kerül (az első tagnál nem kell). */
const pfrac = (n: number, d: number, first = false): Inline =>
  n < 0 ? (first ? [MINUS, frac(-n, d)] : ['(', MINUS, frac(-n, d), ')']) : [frac(n, d)];

/** Elsőfokú kifejezés a tagok sorrendjében, összevonás nélkül: [együttható, változó]. */
function lin(terms: [number, string][]): string {
  let out = '';
  for (const [c, v] of terms) {
    if (c === 0) continue;
    const abs = Math.abs(c);
    const body = v && abs === 1 ? v : `${num(abs)}${v}`;
    if (!out) out = c < 0 ? `${MINUS}${body}` : body;
    else out += ` ${c < 0 ? MINUS : '+'} ${body}`;
  }
  return out || '0';
}

/** Tagok összevonása változónként (a változók első előfordulásának sorrendjében). */
function combine(terms: [number, string][]): [number, string][] {
  const order: string[] = [];
  const sum: Record<string, number> = {};
  for (const [c, v] of terms) {
    if (!(v in sum)) order.push(v);
    sum[v] = (sum[v] ?? 0) + c;
  }
  const vars = order.filter((v) => v).concat(order.includes('') ? [''] : []);
  return vars.map((v) => [sum[v], v]);
}

/** Szorzó a zárójel előtt: 1 → „”, −1 → „−”. */
const coef = (k: number) => (k === 1 ? '' : k === -1 ? MINUS : num(k));

const deg = (x: number) => (x * Math.PI) / 180;

/** Háromszög az AB alapon (A az origóban), α és β szöggel: a rajz geometriailag hű. */
function triangle(alpha: number, beta: number, c = 6): [number, number][] {
  const b = (c * Math.sin(deg(beta))) / Math.sin(deg(alpha + beta));
  return [[0, 0], [c, 0], [b * Math.cos(deg(alpha)), b * Math.sin(deg(alpha))]];
}

const POLY_NAME: Record<number, string> = {
  3: 'háromszög', 4: 'négyszög', 5: 'ötszög', 6: 'hatszög', 7: 'hétszög', 8: 'nyolcszög', 9: 'kilencszög', 10: 'tízszög',
  12: 'tizenkétszög', 15: 'tizenötszög', 18: 'tizennyolcszög', 20: 'húszszög',
};
const polyName = (n: number) => POLY_NAME[n] ?? `${n}-szög`;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const G_RAT = 'Racionális számok';
const G_POW = 'Hatványozás, oszthatóság';
const G_ALG = 'Algebrai kifejezések';
const G_EQ = 'Egyenletek';
const G_PCT = 'Százalékszámítás';
const G_MAP = 'Arányosság, hozzárendelés';
const G_ANGLE = 'Szögek, sokszögek';
const G_AREA = 'Terület, térfogat, kör';
const G_STAT = 'Statisztika, valószínűség';

export const GRADE7: TaskType[] = [
  // ─── Racionális számok ─────────────────────────────────────────────────
  {
    id: 'w7-rac-osszeadas', grade: 7, group: G_RAT, title: 'Törtek összeadása, kivonása', instruction: 'Figyelj az előjelekre!',
    gen: (rng) => {
      const [d1, d2] = pick(rng, [[2, 3], [3, 4], [2, 5], [4, 6], [3, 6], [2, 4], [5, 10], [4, 8], [6, 9], [3, 5], [2, 7]] as const);
      const proper = (d: number) => {
        let n = ri(rng, 1, d - 1);
        while (gcd(n, d) !== 1) n = ri(rng, 1, d - 1);
        return n;
      };
      const n1 = signed(rng, proper(d1), 0.6);
      const n2 = signed(rng, proper(d2), 0.4);
      const plus = rng() < 0.5;
      const swap = rng() < 0.5;
      const [a, b, c, d] = swap ? [n2, d2, n1, d1] : [n1, d1, n2, d2];
      const value = plus ? a * d + c * b : a * d - c * b;
      return {
        key: textKey([a, b, plus ? '+' : '-', c, d]),
        ...eq([...pfrac(a, b, true), ` ${plus ? '+' : MINUS} `, ...pfrac(c, d)], sfrac(value, b * d), 2.2),
      };
    },
  },
  {
    id: 'w7-rac-szorzas', grade: 7, group: G_RAT, title: 'Törtek szorzása, osztása', instruction: 'Figyelj az előjelekre!',
    gen: (rng) => {
      const red = (): [number, number] => {
        for (;;) {
          const [n, dd] = [ri(rng, 1, 9), ri(rng, 2, 9)];
          if (n % dd !== 0 && gcd(n, dd) === 1) return [signed(rng, n, 0.5), dd];
        }
      };
      const [[a, b], [c, d]] = [red(), red()];
      const times = rng() < 0.5;
      return {
        key: textKey([a, b, times ? 'm' : 'd', c, d]),
        ...eq([...pfrac(a, b, true), times ? ' · ' : ' : ', ...pfrac(c, d)], times ? sfrac(a * c, b * d) : sfrac(a * d, b * c), 2.2),
      };
    },
  },
  {
    id: 'w7-rac-tizedes', grade: 7, group: G_RAT, title: 'Műveletek tizedes törtekkel',
    gen: (rng) => {
      const op = pick(rng, ['+', MINUS, '·']);
      const a = signed(rng, op === '·' ? ri(rng, 2, 9) / 10 * pick(rng, [1, 10]) : ri(rng, 2, 60) / 10, 0.5);
      const b = signed(rng, op === '·' ? ri(rng, 2, 9) / 10 : ri(rng, 2, 60) / 10, 0.5);
      const value = op === '+' ? a + b : op === MINUS ? a - b : a * b;
      return { key: textKey([a, op, b]), ...eq(`${num(a)} ${op} ${par(b)}`, Math.round(value * 1e6) / 1e6, 2.4) };
    },
  },
  {
    id: 'w7-rac-relacio', grade: 7, group: G_RAT, title: 'Racionális számok összehasonlítása', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      const make = (): [Inline, number] => {
        if (rng() < 0.5) {
          const d = ri(rng, 2, 9);
          const n = signed(rng, ri(rng, 1, 2 * d - 1), 0.7);
          const g = gcd(n, d);
          return [sfrac(n / g, d / g), n / d];
        }
        const v = signed(rng, ri(rng, 1, 25) / 10, 0.7);
        return [[num(v)], v];
      };
      const [l, x] = make();
      let [r, y] = make();
      for (let i = 0; i < 5 && x === y; i++) [r, y] = make();
      const sign = x < y ? '<' : x > y ? '>' : '=';
      return { key: textKey([x, y]), body: [...l, ' ', BOX, ' ', ...r], answer: [...l, ` ${sign} `, ...r] };
    },
  },

  // ─── Hatványozás, oszthatóság ──────────────────────────────────────────
  {
    id: 'w7-hatvany-ertek', grade: 7, group: G_POW, title: 'Hatványérték',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      if (form === 0) {
        const [b, lo, hi] = pick(rng, [[2, 2, 10], [3, 2, 5], [4, 2, 4], [5, 2, 4], [10, 2, 6], [7, 0, 2], [1, 5, 20], [6, 2, 3]] as const);
        const e = ri(rng, lo, hi);
        return { key: textKey([form, b, e]), ...eq([sup(String(b), e)], b ** e, 2.6) };
      }
      if (form === 1) {
        const [b, lo, hi] = pick(rng, [[-2, 2, 7], [-3, 2, 4], [-1, 3, 15], [-5, 2, 3], [-10, 2, 5]] as const);
        const e = ri(rng, lo, hi);
        return { key: textKey([form, b, e]), ...eq([sup(par(b), e)], b ** e, 2.6) };
      }
      if (form === 2) {
        const [b, e] = pick(rng, [[2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [5, 2], [4, 2], [10, 3], [1, 6], [6, 2], [7, 2]] as const);
        return { key: textKey([form, b, e]), ...eq([MINUS, sup(String(b), e)], -(b ** e), 2.6) };
      }
      if (form === 3) {
        const [n, d] = pick(rng, [[1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 5], [1, 10], [4, 5]] as const);
        const e = n === 1 && d === 10 ? ri(rng, 2, 3) : pick(rng, [2, 2, 3]);
        const neg = rng() < 0.3;
        const base: Inline = ['(', ...(neg ? [MINUS] : []), frac(n, d), ')'];
        const value = sfrac((neg ? -1 : 1) ** e * n ** e, d ** e);
        return { key: textKey([form, n, d, e, neg ? 1 : 0]), ...eq([sup(base, e)], value, 2.6) };
      }
      const b = pick(rng, [0.1, 0.2, 0.3, 0.5, 0.4, 1.1, 1.2, 1.5, 0.9]);
      const e = b === 0.1 || b === 0.2 || b === 0.5 ? ri(rng, 2, 3) : 2;
      return { key: textKey([form, b, e]), ...eq([sup(`(${num(b)})`, e)], Math.round(b ** e * 1e6) / 1e6, 2.6) };
    },
  },
  {
    id: 'w7-hatvany-azonossag', grade: 7, group: G_POW, title: 'Hatványozás azonosságai', instruction: 'Írd fel egyetlen hatványként!',
    gen: (rng) => {
      const B = pick(rng, ['2', '3', '5', '7', '10', 'a', 'x', 'y']);
      const form = ri(rng, 0, 3);
      const m = ri(rng, 2, 9);
      const n = ri(rng, 2, form === 2 ? 4 : 8);
      const key = textKey([B, form, m, n]);
      if (form === 0) return { key, body: [sup(B, m), ' · ', sup(B, n), ' = ', sup(B, [BOX])], answer: [sup(B, m + n)] };
      if (form === 1) return { key, body: [sup(B, m + n), ' : ', sup(B, n), ' = ', sup(B, [BOX])], answer: [sup(B, m)] };
      if (form === 2) return { key, body: [sup(['(', sup(B, m), ')'], n), ' = ', sup(B, [BOX])], answer: [sup(B, m * n)] };
      return { key, body: [sup(B, m), ' · ', sup(B, [BOX]), ` = `, sup(B, m + n)], answer: [sup(B, n)] };
    },
  },
  {
    id: 'w7-negyzetszam', grade: 7, group: G_POW, title: 'Négyzetszámok',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const n = ri(rng, 11, 25);
        return { key: textKey([form, n]), ...eq(`${n}²`, n * n) };
      }
      if (form === 1) {
        const n = ri(rng, 2, 15);
        return { key: textKey([form, n]), ...eq(`(${MINUS}${n})²`, n * n) };
      }
      if (form === 2) {
        const v = pick(rng, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.5, 2.5, 0.05]);
        return { key: textKey([form, v]), ...eq(`${num(v)}²`, Math.round(v * v * 1e6) / 1e6, 2.6) };
      }
      const n = ri(rng, 11, 20);
      return { key: textKey([form, n]), body: [blank(2), `² = ${n * n}`, '  (pozitív szám)'], answer: [num(n)] };
    },
  },
  {
    id: 'w7-normalalak', grade: 7, group: G_POW, title: 'Normálalak',
    gen: (rng) => {
      const mant = rng() < 0.5 ? ri(rng, 11, 99) / 10 : ri(rng, 101, 999) / 100;
      const k = ri(rng, 3, 8);
      const n = Math.round(mant * 10 ** k);
      if (rng() < 0.6) return { key: textKey(['n', mant, k]), ...eq(num(n), [`${num(mant)} · `, sup('10', k)], 4) };
      return { key: textKey(['v', mant, k]), ...eq([`${num(mant)} · `, sup('10', k)], n, 4) };
    },
  },
  {
    id: 'w7-primtenyezo', grade: 7, group: G_POW, title: 'Prímtényezős felbontás', instruction: 'Bontsd prímtényezőkre!',
    gen: (rng) => {
      let factors: number[] = [];
      let n = 1;
      while (factors.length < 3 || n < 24) {
        factors = [];
        n = 1;
        const count = ri(rng, 3, 5);
        for (let i = 0; i < count; i++) {
          const p = pick(rng, [2, 2, 2, 3, 3, 5, 5, 7, 11, 13]);
          if (n * p > 400) break;
          factors.push(p);
          n *= p;
        }
      }
      const primes = [...new Set(factors)].sort((a, b) => a - b);
      const answer: Inline = [];
      primes.forEach((p, i) => {
        const e = factors.filter((f) => f === p).length;
        if (i) answer.push(' · ');
        answer.push(e > 1 ? sup(String(p), e) : String(p));
      });
      return { key: textKey([n]), body: [`${n} = `, blank(4.5)], answer };
    },
  },
  {
    id: 'w7-lnko-lkkt', grade: 7, group: G_POW, title: 'Legnagyobb közös osztó, lkkt', instruction: '(a; b): lnko,   [a; b]: lkkt',
    gen: (rng) => {
      let g = ri(rng, 2, 15);
      let p = ri(rng, 1, 9);
      let q = ri(rng, 2, 9);
      while (p === q || gcd(p, q) !== 1 || g * p * q > 500) [g, p, q] = [ri(rng, 2, 15), ri(rng, 1, 9), ri(rng, 2, 9)];
      const [a, b] = rng() < 0.5 ? [g * p, g * q] : [g * q, g * p];
      if (rng() < 0.5) return { key: textKey(['o', a, b]), ...eq(`(${a}; ${b})`, g) };
      return { key: textKey(['t', a, b]), ...eq(`[${a}; ${b}]`, lcm(a, b)) };
    },
  },

  // ─── Algebrai kifejezések ──────────────────────────────────────────────
  {
    id: 'w7-osszevonas', grade: 7, group: G_ALG, title: 'Összevonás', instruction: 'Vond össze!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const c = () => signed(rng, ri(rng, 1, 9), 0.4);
      const terms: [number, string][] =
        form === 0 ? [[ri(rng, 1, 9), 'x'], [c(), 'x'], [c(), 'x']]
          : form === 1 ? shuffle(rng, [[ri(rng, 1, 9), 'a'], [c(), 'b'], [c(), 'a'], [c(), 'b']] as [number, string][])
            : [[ri(rng, 2, 9), 'x'], [c(), ''], [c(), 'x'], [c(), '']];
      const expr = lin(terms);
      return { key: expr, ...eq(expr, lin(combine(terms)), 3.4) };
    },
  },
  {
    id: 'w7-helyettesites', grade: 7, group: G_ALG, title: 'Helyettesítési érték',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const x = signed(rng, ri(rng, 1, 5), 0.6);
      const a = signed(rng, ri(rng, 2, 6), 0.3);
      const b = signed(rng, ri(rng, 1, 9), 0.5);
      const [expr, value]: [string, number] =
        form === 0 ? [lin([[a, 'x'], [b, '']]), a * x + b]
          : form === 1 ? [lin([[b, ''], [a, 'x']]), b + a * x]
            : [lin([[1, 'x²'], [b, '']]), x * x + b];
      return { key: textKey([expr, x]), body: [`${expr},  ha x = ${num(x)}:  `, blank(2)], answer: [num(value)] };
    },
  },
  {
    id: 'w7-zarojelfelbontas', grade: 7, group: G_ALG, title: 'Zárójelfelbontás', instruction: 'Bontsd fel a zárójelet!',
    gen: (rng) => {
      const k = signed(rng, ri(rng, 1, 6), 0.45);
      const a = ri(rng, 1, 5);
      const b = signed(rng, ri(rng, 1, 9), 0.5);
      const v = pick(rng, ['x', 'a', 'y']);
      const inner = rng() < 0.5 ? lin([[a, v], [b, '']]) : lin([[b, ''], [a, v]]);
      return { key: textKey([k, inner]), ...eq(`${coef(k)}(${inner})`, lin([[k * a, v], [k * b, '']]), 3.4) };
    },
  },
  {
    id: 'w7-kiemeles', grade: 7, group: G_ALG, title: 'Kiemelés', instruction: 'Emeld ki a közös tényezőt!',
    gen: (rng) => {
      const g = ri(rng, 2, 9);
      const a = ri(rng, 1, 5);
      let b = signed(rng, ri(rng, 1, 9), 0.5);
      while (gcd(a, Math.abs(b)) !== 1) b += b > 0 ? 1 : -1;
      const v = pick(rng, ['x', 'a', 'y']);
      return {
        key: textKey([g, a, b, v]),
        body: [`${lin([[g * a, v], [g * b, '']])} = ${g}(`, blank(3), ')'],
        answer: [lin([[a, v], [b, '']])],
      };
    },
  },

  // ─── Egyenletek ────────────────────────────────────────────────────────
  {
    id: 'w7-egyenlet-egylepes', grade: 7, group: G_EQ, title: 'Egyszerű egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const s = signed(rng, ri(rng, 1, 12), 0.4);
      const a = ri(rng, 2, 9);
      const forms: [string, number, number][] = [
        [`x + ${a}`, s + a, s],
        [`x ${MINUS} ${a}`, s - a, s],
        [`${a}x`, a * s, s],
        [`x : ${a}`, s, a * s],
      ];
      const [lhs, rhs, x] = forms[form];
      return { key: textKey([lhs, rhs]), body: [`${lhs} = ${num(rhs)}       x = `, blank(2)], answer: [`x = ${num(x)}`] };
    },
  },
  {
    id: 'w7-egyenlet-ketlepes', grade: 7, group: G_EQ, title: 'Kétlépéses egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const a = signed(rng, ri(rng, 2, 9), 0.2);
      const b = signed(rng, ri(rng, 1, 15), 0.5);
      const s = ri(rng, -6, 10);
      return { key: textKey([a, b, s]), body: [`${lin([[a, 'x'], [b, '']])} = ${num(a * s + b)}       x = `, blank(2)], answer: [`x = ${num(s)}`] };
    },
  },
  {
    id: 'w7-egyenlet-ketoldal', grade: 7, group: G_EQ, title: 'Ismeretlen mindkét oldalon', instruction: 'Oldd meg mérlegelvvel!',
    gen: (rng) => {
      const a = ri(rng, 2, 9);
      let c = ri(rng, 1, 8);
      if (c === a) c = a - 1;
      const s = signed(rng, ri(rng, 1, 8), 0.4);
      const b = signed(rng, ri(rng, 1, 12), 0.5);
      const d = (a - c) * s + b;
      return {
        key: textKey([a, b, c, d]),
        body: [`${lin([[a, 'x'], [b, '']])} = ${lin([[c, 'x'], [d, '']])}       x = `, blank(2)],
        answer: [`x = ${num(s)}`],
      };
    },
  },

  // ─── Százalékszámítás ──────────────────────────────────────────────────
  {
    id: 'w7-szazalekertek', grade: 7, group: G_PCT, title: 'Százalékérték',
    gen: (rng) => {
      const p = pick(rng, [2, 3, 4, 6, 8, 12, 15, 18, 35, 45, 65, 110, 120, 150, 250]);
      const step = 100 / gcd(p, 100);
      const n = step * ri(rng, 1, Math.max(3, Math.floor(1500 / step)));
      return { key: textKey([p, n]), body: [`${num(n)} ${p}%-a = `, blank(2.4)], answer: [num((n * p) / 100)] };
    },
  },
  {
    id: 'w7-alap', grade: 7, group: G_PCT, title: 'A 100% kiszámítása',
    gen: (rng) => {
      const p = pick(rng, [5, 10, 15, 20, 25, 30, 40, 60, 75, 80, 120, 150]);
      const step = 100 / gcd(p, 100);
      const n = step * ri(rng, 1, Math.max(3, Math.floor(1200 / step)));
      return { key: textKey([p, n]), body: [`${p}% → ${num((n * p) / 100)},   100% → `, blank(2.4)], answer: [num(n)] };
    },
  },
  {
    id: 'w7-szazalekalap', grade: 7, group: G_PCT, title: 'Hány százalék?',
    gen: (rng) => {
      const b = pick(rng, [20, 25, 40, 50, 60, 80, 120, 200, 250, 300, 400, 500]);
      const unit = 100 / gcd(b, 100);
      const p = unit * ri(rng, 1, Math.floor(150 / unit));
      return { key: textKey([b, p]), body: [`${num(b)} → 100%,   ${num((b * p) / 100)} → `, blank(2), '%'], answer: [`${p}%`] };
    },
  },
  {
    id: 'w7-szazalek-valtozas', grade: 7, group: G_PCT, title: 'Növelés, csökkentés százalékkal',
    gen: (rng) => {
      const p = pick(rng, [5, 10, 15, 20, 25, 30, 40, 50]);
      const step = 100 / gcd(p, 100);
      const n = step * ri(rng, Math.ceil(200 / step), Math.floor(6000 / step));
      const up = rng() < 0.5;
      return {
        key: textKey([n, p, up ? 1 : 0]),
        body: [`${num(n)} Ft ${p}%-kal ${up ? 'több' : 'kevesebb'}: `, blank(2.4), ' Ft'],
        answer: [`${num(up ? (n * (100 + p)) / 100 : (n * (100 - p)) / 100)} Ft`],
      };
    },
  },

  // ─── Arányosság, hozzárendelés ─────────────────────────────────────────
  {
    id: 'w7-forditott-aranyossag', grade: 7, group: G_MAP, title: 'Fordított arányosság',
    gen: (rng) => {
      for (;;) {
        const a = ri(rng, 2, 8);
        const x = ri(rng, 2, 12);
        const opts = [2, 3, 4, 5, 6, 8, 10, 12].filter((b) => b !== a && (a * x) % b === 0);
        if (!opts.length) continue;
        const b = pick(rng, opts);
        return { key: textKey([a, x, b]), body: [`${a} fő ${x} nap alatt, ${b} fő: `, blank(2), ' nap'], answer: [`${(a * x) / b} nap`] };
      }
    },
  },
  {
    id: 'w7-hozzarendeles', grade: 7, group: G_MAP, title: 'Hozzárendelési szabály',
    gen: (rng) => {
      const m = signed(rng, ri(rng, 1, 5), 0.3);
      const c = signed(rng, ri(rng, 0, 9), 0.5);
      const rule = lin([[m, 'x'], [c, '']]);
      const x = ri(rng, -5, 6);
      if (rng() < 0.6) return { key: textKey(['f', rule, x]), body: [`x → ${rule},   ${num(x)} → `, blank(2)], answer: [num(m * x + c)] };
      return { key: textKey(['b', rule, x]), body: [`x → ${rule},   `, blank(2), ` → ${num(m * x + c)}`], answer: [num(x)] };
    },
  },
  {
    id: 'w7-koordinata', grade: 7, group: G_MAP, title: 'Pontok koordinátái', instruction: 'Olvasd le a koordinátákat!',
    gen: (rng) => {
      const pt = () => [ri(rng, -5, 5), ri(rng, -4, 4)] as const;
      let A = pt();
      while (A[0] === 0 && A[1] === 0) A = pt();
      let B = pt();
      while ((B[0] === 0 && B[1] === 0) || (B[0] === A[0] && B[1] === A[1])) B = pt();
      const figure: CoordFigure = { kind: 'coords', x: [-5, 5], y: [-4, 4], points: [{ x: A[0], y: A[1], name: 'A' }, { x: B[0], y: B[1], name: 'B' }] };
      return {
        key: textKey([...A, ...B]), figure,
        body: ['A(', blank(1.4), '; ', blank(1.4), '),   B(', blank(1.4), '; ', blank(1.4), ')'],
        answer: [`A(${num(A[0])}; ${num(A[1])}),   B(${num(B[0])}; ${num(B[1])})`],
      };
    },
  },

  // ─── Szögek, sokszögek ─────────────────────────────────────────────────
  {
    id: 'w7-haromszog-szog', grade: 7, group: G_ANGLE, title: 'A háromszög szögei', instruction: 'Mekkora a hiányzó szög?',
    gen: (rng) => {
      let alpha: number;
      let beta: number;
      if (rng() < 0.2) [alpha, beta] = rng() < 0.5 ? [90, ri(rng, 5, 12) * 5] : [ri(rng, 5, 12) * 5, 90];
      else {
        alpha = ri(rng, 5, 22) * 5;
        beta = ri(rng, 5, Math.min(22, (155 - alpha) / 5)) * 5;
      }
      const angles = [alpha, beta, 180 - alpha - beta];
      const u = ri(rng, 0, 2);
      const names = ['α', 'β', 'γ'];
      const figure: PolygonFigure = {
        kind: 'polygon', pts: triangle(alpha, beta),
        angles: angles.map((x, i) => (i === u ? { i, text: [names[i]] } : x === 90 ? { i, right: true } : { i, text: [`${x}°`] })),
      };
      return { key: textKey([alpha, beta, u]), figure, body: [`${names[u]} = `, blank(2), '°'], answer: [`${names[u]} = ${angles[u]}°`] };
    },
  },
  {
    id: 'w7-egyenlo-szaru', grade: 7, group: G_ANGLE, title: 'Egyenlő szárú háromszög', instruction: 'AC = BC. Mekkora a szög?',
    gen: (rng) => {
      const apexGiven = rng() < 0.5;
      const base = apexGiven ? (180 - 2 * ri(rng, 10, 70)) / 2 : ri(rng, 6, 15) * 5;
      const apex = 180 - 2 * base;
      const figure: PolygonFigure = {
        kind: 'polygon', pts: triangle(base, base, 4),
        vertices: [{ i: 0, name: 'A' }, { i: 1, name: 'B' }, { i: 2, name: 'C' }],
        angles: apexGiven ? [{ i: 0, text: ['α'] }, { i: 2, text: [`${apex}°`] }] : [{ i: 0, text: [`${base}°`] }, { i: 2, text: ['γ'] }],
      };
      return {
        key: textKey([apexGiven ? 'c' : 'a', base]), figure,
        body: [apexGiven ? 'α = ' : 'γ = ', blank(2), '°'],
        answer: [apexGiven ? `α = ${base}°` : `γ = ${apex}°`],
      };
    },
  },
  {
    id: 'w7-sokszog-szogek', grade: 7, group: G_ANGLE, title: 'Sokszögek szögösszege',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const n = pick(rng, [4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20]);
        return { key: textKey([form, n]), body: [`${cap(polyName(n))} szögeinek összege: `, blank(2.4), '°'], answer: [`${(n - 2) * 180}°`] };
      }
      if (form === 1) {
        const n = pick(rng, [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
        return { key: textKey([form, n]), body: [`Szabályos ${polyName(n)} egy szöge: `, blank(2), '°'], answer: [`${((n - 2) * 180) / n}°`] };
      }
      const n = ri(rng, 4, 14);
      return { key: textKey([form, n]), body: [`Szögösszeg ${num((n - 2) * 180)}°, csúcsok száma: `, blank(2)], answer: [num(n)] };
    },
  },
  {
    id: 'w7-atlok', grade: 7, group: G_ANGLE, title: 'Sokszögek átlói',
    gen: (rng) => {
      const n = ri(rng, 4, 20);
      if (rng() < 0.6) return { key: textKey(['o', n]), body: [`${cap(polyName(n))} átlóinak száma: `, blank(2)], answer: [num((n * (n - 3)) / 2)] };
      return { key: textKey(['c', n]), body: [`${cap(polyName(n))}, egy csúcsból induló átlók: `, blank(2)], answer: [num(n - 3)] };
    },
  },

  // ─── Terület, térfogat, kör ────────────────────────────────────────────
  {
    id: 'w7-haromszog-terulet', grade: 7, group: G_AREA, title: 'A háromszög területe', instruction: 'Az adatok cm-ben vannak.',
    gen: (rng) => {
      if (rng() < 0.3) {
        const a = ri(rng, 3, 10);
        const b = ri(rng, 2, 8);
        const figure: Figure = {
          kind: 'polygon', pts: [[0, 0], [a, 0], [0, b]], angles: [{ i: 0, right: true }],
          sides: [{ i: 0, text: [`${a}`] }, { i: 2, text: [`${b}`] }],
        };
        return { key: textKey(['d', a, b]), figure, body: ['T = ', blank(2.4), ' cm²'], answer: [`T = ${num((a * b) / 2)} cm²`] };
      }
      const a = ri(rng, 4, 12);
      const m = ri(rng, 2, 8);
      const x = Math.round(a * pick(rng, [0.25, 0.3, 0.35, 0.4]) * 10) / 10;
      const figure: Figure = {
        kind: 'polygon', pts: [[0, 0], [a, 0], [x, m]],
        sides: [{ i: 0, text: [`a = ${a}`] }],
        extra: [{ from: [x, 0], to: [x, m], text: [`m = ${m}`] }],
      };
      return { key: textKey(['m', a, m]), figure, body: ['T = ', blank(2.4), ' cm²'], answer: [`T = ${num((a * m) / 2)} cm²`] };
    },
  },
  {
    id: 'w7-paralelogramma', grade: 7, group: G_AREA, title: 'A paralelogramma területe', instruction: 'Az adatok cm-ben vannak.',
    gen: (rng) => {
      const a = ri(rng, 4, 12);
      const m = ri(rng, 2, 7);
      const s = ri(rng, 1, 3);
      const figure: Figure = {
        kind: 'polygon', pts: [[0, 0], [a, 0], [a + s, m], [s, m]],
        sides: [{ i: 0, text: [`a = ${a}`] }],
        extra: [{ from: [a, 0], to: [a + s, 0] }, { from: [a + s, 0], to: [a + s, m], text: [`m = ${m}`] }],
      };
      return { key: textKey([a, m, s]), figure, body: ['T = ', blank(2.4), ' cm²'], answer: [`T = ${a * m} cm²`] };
    },
  },
  {
    id: 'w7-trapez', grade: 7, group: G_AREA, title: 'A trapéz területe', instruction: 'Az adatok cm-ben vannak.',
    gen: (rng) => {
      const a = ri(rng, 6, 14);
      const s = ri(rng, 1, 3);
      const c = ri(rng, 2, a - s - 1);
      const m = ri(rng, 2, 7);
      const figure: Figure = {
        kind: 'polygon', pts: [[0, 0], [a, 0], [s + c, m], [s, m]],
        sides: [{ i: 0, text: [`a = ${a}`] }, { i: 2, text: [`c = ${c}`] }],
        extra: [{ from: [s, 0], to: [s, m], text: [`m = ${m}`] }],
      };
      return { key: textKey([a, c, m, s]), figure, body: ['T = ', blank(2.4), ' cm²'], answer: [`T = ${num(((a + c) * m) / 2)} cm²`] };
    },
  },
  {
    id: 'w7-kor-kerulet', grade: 7, group: G_AREA, title: 'A kör kerülete', instruction: 'π ≈ 3,14',
    gen: (rng) => {
      const byD = rng() < 0.4;
      const r = ri(rng, 1, 12);
      const figure: Figure = { kind: 'circle', mode: byD ? 'd' : 'r', label: [byD ? `d = ${2 * r} cm` : `r = ${r} cm`] };
      return { key: textKey([byD ? 'd' : 'r', r]), figure, body: ['K ≈ ', blank(2.6), ' cm'], answer: [`K ≈ ${num(Math.round(2 * r * PI * 100) / 100)} cm`] };
    },
  },
  {
    id: 'w7-kor-terulet', grade: 7, group: G_AREA, title: 'A kör területe', instruction: 'π ≈ 3,14',
    gen: (rng) => {
      const byD = rng() < 0.3;
      const r = ri(rng, 1, 10);
      const figure: Figure = { kind: 'circle', mode: byD ? 'd' : 'r', label: [byD ? `d = ${2 * r} cm` : `r = ${r} cm`] };
      return { key: textKey([byD ? 'd' : 'r', r]), figure, body: ['T ≈ ', blank(2.6), ' cm²'], answer: [`T ≈ ${num(Math.round(r * r * PI * 100) / 100)} cm²`] };
    },
  },
  {
    id: 'w7-hasab', grade: 7, group: G_AREA, title: 'A hasáb térfogata', instruction: 'V = alapterület · magasság',
    gen: (rng) => {
      const t = ri(rng, 2, 30);
      const m = ri(rng, 2, 12);
      const Ta: MNode = { t: 'sub', base: ['T'], sub: ['a'] };
      if (rng() < 0.6) return { key: textKey(['v', t, m]), body: [Ta, ` = ${t} cm²,  m = ${m} cm,  V = `, blank(2.4), ' cm³'], answer: [`V = ${t * m} cm³`] };
      return { key: textKey(['m', t, m]), body: [`V = ${t * m} cm³,  `, Ta, ` = ${t} cm²,  m = `, blank(2), ' cm'], answer: [`m = ${m} cm`] };
    },
  },
  {
    id: 'w7-mertekegyseg', grade: 7, group: G_AREA, title: 'Terület, térfogat mértékegységei', instruction: 'Váltsd át!',
    gen: (rng) => {
      const [big, small, factor] = pick(rng, [
        ['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['m²', 'cm²', 10000], ['ha', 'm²', 10000], ['m³', 'dm³', 1000],
        ['dm³', 'cm³', 1000], ['l', 'cm³', 1000], ['m³', 'l', 1000], ['dm³', 'l', 1], ['cm³', 'ml', 1],
      ] as const);
      const x = pick(rng, [0.5, 1.5, 2.5, 0.2, 0.25, 0.75, 1.2, 3.4, 0.08, 0.05, 4.5, 7]);
      const toSmall = rng() < 0.6;
      const [from, fromU, to, toU] = toSmall ? [x, big, x * factor, small] : [x * factor, small, x, big];
      return { key: textKey([from, fromU, toU]), body: [`${num(from)} ${fromU} = `, blank(3), ` ${toU}`], answer: [`${num(to)} ${toU}`] };
    },
  },

  // ─── Statisztika, valószínűség ─────────────────────────────────────────
  {
    id: 'w7-median', grade: 7, group: G_STAT, title: 'Medián', instruction: 'Rendezd sorba, és keresd a középsőt!',
    gen: (rng) => {
      const n = pick(rng, [5, 5, 6, 7]);
      const xs = Array.from({ length: n }, () => ri(rng, 1, 30));
      const sorted = [...xs].sort((a, b) => a - b);
      const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      return { key: textKey(xs), body: [`${list(xs)}  mediánja: `, blank(2)], answer: [num(med)] };
    },
  },
  {
    id: 'w7-atlag', grade: 7, group: G_STAT, title: 'Átlag negatív számokkal',
    gen: (rng) => {
      const n = ri(rng, 4, 5);
      const mean = ri(rng, -4, 4);
      let xs: number[] = [];
      let last = 99;
      while (Math.abs(last) > 12) {
        xs = Array.from({ length: n - 1 }, () => ri(rng, -9, 9));
        last = mean * n - xs.reduce((a, b) => a + b, 0);
      }
      const all = shuffle(rng, [...xs, last]);
      return { key: textKey(all), body: [`${list(all)}  átlaga: `, blank(2)], answer: [num(mean)] };
    },
  },
  {
    id: 'w7-valoszinuseg', grade: 7, group: G_STAT, title: 'Valószínűség', instruction: 'Mennyi a valószínűsége?',
    gen: (rng) => {
      if (rng() < 0.5) {
        const [event, k] = pick(rng, [
          ['páros szám', 3], ['hatos', 1], ['3-nál nagyobb', 3], ['prímszám', 3], ['5-nél kisebb', 4], ['legalább 5', 2],
          ['egyes', 1], ['páratlan szám', 3], ['3-mal osztható', 2], ['hetes', 0], ['6-nál nem nagyobb', 6], ['2-nél kisebb', 1],
        ] as const);
        return { key: event, body: [`Dobókocka, ${event}: `, blank(2)], answer: fracAnswer(k, 6) };
      }
      const r = ri(rng, 1, 9);
      const b = ri(rng, 1, 9);
      const red = rng() < 0.5;
      return { key: textKey([r, b, red ? 1 : 0]), body: [`${r} piros, ${b} kék golyó; ${red ? 'piros' : 'kék'}: `, blank(2)], answer: fracAnswer(red ? r : b, r + b) };
    },
  },
];
