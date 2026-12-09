/**
 * 10. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * A fájl elején a középiskolai (10–12.) típusok közös segédfüggvényei állnak;
 * a grade11.ts és a grade12.ts innen importálja őket.
 */
import type { Inline, MNode } from '@/lib/vectorPdf/types';
import type { CoordFigure, PolygonFigure, Rng, Task, TaskType } from './types';
import { MINUS, blank, frac, gcd, num, pick, ri, shuffle } from './util';

// ─── Közös segédek (10–12.) ──────────────────────────────────────────────

export const textKey = (parts: (string | number)[]) => parts.join('|');

export const eq = (expr: Inline | string, answer: Inline | string | number, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [...(typeof expr === 'string' ? [expr] : expr), ' = ', blank(w)],
  answer: typeof answer === 'number' ? [num(answer)] : typeof answer === 'string' ? [answer] : answer,
});

const asInline = (x: string | Inline): Inline => (typeof x === 'string' ? [x] : x);
export const sup = (base: string | Inline, exp: string | Inline): MNode => ({ t: 'sup', base: asInline(base), exp: asInline(exp) });
export const sub = (base: string | Inline, s: string | number | Inline): MNode => ({
  t: 'sub', base: asInline(base), sub: typeof s === 'number' ? [String(s)] : asInline(s),
});
export const sqrt = (of: string | number | Inline): MNode => ({ t: 'sqrt', of: typeof of === 'number' ? [num(of)] : asInline(of) });
/** n-edik gyök: a gyökkitevő a gyökjel bal felső sarkában. */
export const root = (n: number, of: string | number | Inline): Inline => {
  const s = sqrt(of) as Extract<MNode, { t: 'sqrt' }>;
  return n === 2 ? [s] : [{ ...s, index: [String(n)] }];
};

export const X1 = sub('x', 1);
export const X2 = sub('x', 2);

/** k·√s alak (k = 1: √s, k = −1: −√s, s = 1: k). */
export function surd(k: number, s: number): Inline {
  if (k === 0) return ['0'];
  if (s === 1) return [num(k)];
  const coef: Inline = k === 1 ? [] : k === -1 ? [MINUS] : [num(k)];
  return [...coef, sqrt(s)];
}

/** √n = k·√s, ahol s négyzetmentes. */
export function simplifySqrt(n: number): [number, number] {
  let k = 1;
  let s = n;
  for (let f = 2; f * f <= s; f++) {
    while (s % (f * f) === 0) {
      s /= f * f;
      k *= f;
    }
  }
  return [k, s];
}

/** Előjeles, egyszerűsített tört (egész, ha a nevező 1). */
export function sfrac(n: number, d: number): Inline {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(Math.abs(n), d) || 1;
  n /= g;
  d /= g;
  if (d === 1) return [num(n)];
  return n < 0 ? [MINUS, frac(-n, d)] : [frac(n, d)];
}

/** (n/d)·π alakban, pl. 6π, π/3, 4π/3. */
export function piInline(n: number, d = 1): Inline {
  const g = gcd(Math.abs(n), d) || 1;
  n /= g;
  d /= g;
  if (n === 0) return ['0'];
  const sign: Inline = n < 0 ? [MINUS] : [];
  const top = `${Math.abs(n) === 1 ? '' : num(Math.abs(n))}π`;
  return d === 1 ? [...sign, top] : [...sign, frac(top, d)];
}

/** Előjeles tag egy összegben: első tagnál „−3x”, később „ − 3x” / „ + 3x”. */
function term(c: number, v: string, first: boolean): string {
  const a = Math.abs(c);
  const body = v ? `${a === 1 ? '' : num(a)}${v}` : num(a);
  if (first) return (c < 0 ? MINUS : '') + body;
  return (c < 0 ? ` ${MINUS} ` : ' + ') + body;
}

/** Polinom / lineáris kifejezés szövege, pl. poly([[1,'x²'],[−5,'x'],[6,'']]) → „x² − 5x + 6”. */
export function poly(cs: [number, string][]): string {
  let out = '';
  for (const [c, v] of cs) if (c !== 0) out += term(c, v, out === '');
  return out || '0';
}

/** (x − r) alak: r < 0 esetén (x + |r|), r = 0 esetén x. */
export const shiftX = (r: number, v = 'x') => (r === 0 ? v : `(${v} ${r > 0 ? MINUS : '+'} ${num(Math.abs(r))})`);

/** „+ 3” / „− 3” hozzáfűzendő tag (0-nál üres). */
export const plusConst = (c: number) => (c === 0 ? '' : c > 0 ? ` + ${num(c)}` : ` ${MINUS} ${num(-c)}`);

/** (x − r1)(x − r2) szorzat; a 0 gyökhöz tartozó x tényező kerül előre: x(x + 4). */
export const rootProduct = (r1: number, r2: number) => (r2 === 0 ? `x${shiftX(r1)}` : `${shiftX(r1)}${shiftX(r2)}`);

/** Gyökök a megoldókulcsba: x₁ < x₂, egyetlen gyöknél „x = …”. */
export function rootsAnswer(rs: number[]): Inline {
  const u = [...new Set(rs)].sort((a, b) => a - b);
  if (u.length === 1) return [`x = ${num(u[0])}`];
  return [X1, ` = ${num(u[0])},  `, X2, ` = ${num(u[1])}`];
}

export const pt = (x: number, y: number) => `(${num(x)}; ${num(y)})`;

export const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};

/** Leíró statisztika rövid adatsoron: átlag, medián, módusz vagy terjedelem. */
export function statTask(rng: Rng, form = ri(rng, 0, 3)): Task {
  const n = pick(rng, [5, 5, 6, 7]);
  let data: number[] = [];
  let answer = 0;
  const label = ['Átlag', 'Medián', 'Módusz', 'Terjedelem'][form];
  if (form === 0) {
    for (;;) {
      const m = ri(rng, 4, 16);
      data = Array.from({ length: n - 1 }, () => ri(rng, 1, 20));
      const last = n * m - data.reduce((a, b) => a + b, 0);
      if (last >= 1 && last <= 20) {
        data.push(last);
        answer = m;
        break;
      }
    }
  } else if (form === 2) {
    const pool = shuffle(rng, Array.from({ length: 20 }, (_, i) => i + 1)).slice(0, n - 1);
    data = shuffle(rng, [...pool, pool[0]]);
    answer = pool[0];
  } else {
    data = Array.from({ length: n }, () => ri(rng, 1, 20));
    const s = [...data].sort((a, b) => a - b);
    answer = form === 1 ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : s[n - 1] - s[0];
  }
  return { key: textKey([form, ...data]), body: [`Adatok: ${data.join(', ')}. ${label}: `, blank(2)], answer: [num(answer)] };
}

/** Függvénygrafikon szakaszokra bontva, a koordináta-ablakra vágva. */
export function graphSegments(f: (x: number) => number, x: [number, number], y: [number, number], step = 0.25) {
  const segs: { a: [number, number]; b: [number, number] }[] = [];
  const inside = (v: number) => v >= y[0] - 1e-9 && v <= y[1] + 1e-9;
  for (let xa = x[0]; xa < x[1] - 1e-9; xa += step) {
    const xb = xa + step;
    const ya = f(xa);
    const yb = f(xb);
    if (inside(ya) && inside(yb)) segs.push({ a: [xa, ya], b: [xb, yb] });
  }
  return segs;
}

// ─── 10. osztály ─────────────────────────────────────────────────────────

const G_ROOT = 'Hatványozás, négyzetgyök';
const G_ALG = 'Nevezetes szorzatok';
const G_QUAD = 'Másodfokú egyenletek';
const G_EQ = 'Egyenletek, egyenlőtlenségek';
const G_FN = 'Függvénytranszformációk';
const G_GEO = 'Hasonlóság, kör';
const G_LOGIC = 'Logika, statisztika, valószínűség';

const SQUAREFREE = [2, 3, 5, 6, 7, 10, 11];

/** Magasságtétel: m² = p·q egész számokkal, p + q ≤ 26. */
const ALTITUDE_TRIPLES: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let m = 2; m <= 12; m++) {
    for (let p = 1; p <= m * m; p++) {
      const q = (m * m) / p;
      if (Number.isInteger(q) && p + q <= 26 && Math.max(p, q) <= 4 * Math.min(p, q)) out.push([p, q, m]);
    }
  }
  return out;
})();

const DICE_EVENTS: [string, (k: number) => boolean][] = [
  ['páros', (k) => k % 2 === 0],
  ['páratlan', (k) => k % 2 === 1],
  ['prím', isPrime],
  ['3-mal osztható', (k) => k % 3 === 0],
];

export const GRADE10: TaskType[] = [
  // ─── Hatványozás, négyzetgyök ──────────────────────────────────────────
  {
    id: 'w10-gyok-szorzat', grade: 10, group: G_ROOT, title: 'Gyökök szorzata, hányadosa',
    gen: (rng) => {
      if (rng() < 0.5) {
        const p = pick(rng, SQUAREFREE);
        const s1 = ri(rng, 1, 3);
        let s2 = ri(rng, 1, 4);
        if (s1 === 1 && s2 === 1) s2 = 2;
        return { key: textKey(['m', p, s1, s2]), ...eq([sqrt(p * s1 * s1), ' · ', sqrt(p * s2 * s2)], p * s1 * s2) };
      }
      const b = pick(rng, [2, 3, 5, 6, 7, 8, 10, 12]);
      const k = ri(rng, 2, 6);
      return { key: textKey(['d', b, k]), ...eq([sqrt(b * k * k), ' : ', sqrt(b)], k) };
    },
  },
  {
    id: 'w10-gyok-kiemeles', grade: 10, group: G_ROOT, title: 'Kiemelés a gyökjel alól', instruction: 'Pótold a hiányzó részt!',
    gen: (rng) => {
      const p = pick(rng, SQUAREFREE);
      const k = ri(rng, 2, p > 6 ? 4 : 6);
      if (rng() < 0.6) return { key: textKey(['ki', p, k]), ...eq([sqrt(k * k * p)], surd(k, p), 2.6) };
      return { key: textKey(['be', p, k]), body: [...surd(k, p), ' = ', sqrt([blank(2)])], answer: [sqrt(k * k * p)] };
    },
  },
  {
    id: 'w10-gyok-osszevonas', grade: 10, group: G_ROOT, title: 'Gyökös kifejezések összevonása',
    gen: (rng) => {
      const p = pick(rng, [2, 3, 5, 6, 7]);
      const [s1, s2] = shuffle(rng, [1, 2, 3, 4, 5].filter((s) => s * s * p <= 150)).slice(0, 2);
      const plus = rng() < 0.55;
      return {
        key: textKey([p, s1, s2, plus ? 1 : 0]),
        ...eq([sqrt(s1 * s1 * p), plus ? ' + ' : ` ${MINUS} `, sqrt(s2 * s2 * p)], surd(plus ? s1 + s2 : s1 - s2, p), 2.6),
      };
    },
  },
  {
    id: 'w10-hatvany-negativ', grade: 10, group: G_ROOT, title: 'Negatív és nulla kitevő',
    gen: (rng) => {
      const form = pick(rng, [0, 0, 0, 1, 2, 3]);
      if (form === 3) {
        const b = ri(rng, 2, 15);
        return { key: textKey(['z', b]), ...eq([sup(num(b), '0')], 1) };
      }
      if (form === 2) {
        const [p, q] = pick(rng, [[2, 3], [3, 2], [1, 2], [1, 3], [2, 5], [3, 4], [4, 3], [5, 2], [1, 4], [1, 5]]);
        const n = ri(rng, 1, 2);
        return { key: textKey(['f', p, q, n]), ...eq([sup(['(', frac(p, q), ')'], `${MINUS}${n}`)], sfrac(q ** n, p ** n), 2.2) };
      }
      const neg = form === 1;
      const b = neg ? ri(rng, 2, 4) : pick(rng, [2, 3, 4, 5, 10]);
      const n = ri(rng, 1, b === 2 ? 5 : 3);
      const value = (neg ? -1 : 1) ** n;
      const base = neg ? `(${MINUS}${b})` : num(b);
      return { key: textKey([neg ? 'n' : 'p', b, n]), ...eq([sup(base, `${MINUS}${n}`)], sfrac(value, b ** n), 2.2) };
    },
  },
  {
    id: 'w10-tortkitevo', grade: 10, group: G_ROOT, title: 'Törtkitevős hatvány',
    gen: (rng) => {
      for (;;) {
        const r = ri(rng, 2, 5);
        const q = ri(rng, 2, 4);
        const p = ri(rng, 1, q + 1);
        if (gcd(p, q) !== 1 || r ** q > 256 || r ** p > 256) continue;
        const neg = rng() < 0.25;
        const exp: Inline = [...(neg ? [MINUS] : []), frac(p, q)];
        return { key: textKey([r, p, q, neg ? 1 : 0]), ...eq([sup(num(r ** q), exp)], neg ? sfrac(1, r ** p) : [num(r ** p)], 2.2) };
      }
    },
  },
  {
    id: 'w10-normalalak', grade: 10, group: G_ROOT, title: 'Normálalak', instruction: 'Írd át a másik alakba!',
    gen: (rng) => {
      let d = ri(rng, 11, 99);
      if (d % 10 === 0) d += 1;
      const e = pick(rng, [-5, -4, -3, -2, -1, 2, 3, 4, 5, 6]);
      const mant = `${Math.floor(d / 10)},${d % 10}`;
      const value = e > 0 ? num(d * 10 ** (e - 1)) : `0,${'0'.repeat(-e - 1)}${d}`;
      const normal: Inline = [`${mant} · `, sup('10', num(e))];
      if (rng() < 0.5) return { key: textKey(['n', d, e]), ...eq(value, normal, 4) };
      return { key: textKey(['v', d, e]), ...eq(normal, value, 4) };
    },
  },

  // ─── Nevezetes szorzatok ───────────────────────────────────────────────
  {
    id: 'w10-nevezetes', grade: 10, group: G_ALG, title: 'Nevezetes szorzatok', instruction: 'Pótold a hiányzó számot!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const a = ri(rng, 1, 12) * (rng() < 0.5 ? -1 : 1);
      const A = Math.abs(a);
      const sq = `${shiftX(-a)}²`;
      if (form === 0) return { key: textKey([form, a]), body: [`${sq} = x² ${a > 0 ? '+' : MINUS} `, blank(1.6), `x + ${A * A}`], answer: [num(2 * A)] };
      if (form === 1) return { key: textKey([form, a]), body: [`${sq} = ${poly([[1, 'x²'], [2 * a, 'x']])} + `, blank(1.6)], answer: [num(A * A)] };
      if (form === 2) return { key: textKey([form, A]), body: [`(x + ${A})(x ${MINUS} ${A}) = x² ${MINUS} `, blank(1.6)], answer: [num(A * A)] };
      const k = ri(rng, 2, 5);
      const b = Math.min(A, 9);
      return { key: textKey([form, k, b]), body: [`(${k}x + ${b})(${k}x ${MINUS} ${b}) = `, blank(1.6), `x² ${MINUS} ${b * b}`], answer: [num(k * k)] };
    },
  },
  {
    id: 'w10-szorzatta', grade: 10, group: G_ALG, title: 'Szorzattá alakítás', instruction: 'Pótold a hiányzó számot!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const a = ri(rng, 1, 12);
      const s = rng() < 0.5 ? 1 : -1;
      const sg = s > 0 ? '+' : MINUS;
      if (form === 0) return { key: textKey([form, a]), body: [`x² ${MINUS} ${a * a} = (x + ${a})(x ${MINUS} `, blank(1.6), ')'], answer: [num(a)] };
      if (form === 1) return { key: textKey([form, a, s]), body: [`${poly([[1, 'x²'], [2 * s * a, 'x'], [a * a, '']])} = (x ${sg} `, blank(1.6), ')²'], answer: [num(a)] };
      if (form === 2) return { key: textKey([form, a, s]), body: [`${poly([[1, 'x²'], [s * a, 'x']])} = x(x ${sg} `, blank(1.6), ')'], answer: [num(a)] };
      const r1 = ri(rng, -8, 8) || 1;
      const r2 = ri(rng, 1, 9) * s;
      return {
        key: textKey([form, r1, r2]),
        body: [`${poly([[1, 'x²'], [-(r1 + r2), 'x'], [r1 * r2, '']])} = ${shiftX(r1)}(x ${r2 > 0 ? MINUS : '+'} `, blank(1.6), ')'],
        answer: [num(Math.abs(r2))],
      };
    },
  },

  // ─── Másodfokú egyenletek ──────────────────────────────────────────────
  {
    id: 'w10-gyoktenyezo', grade: 10, group: G_QUAD, title: 'Szorzat alakú, hiányos egyenlet', instruction: 'Oldd meg!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const r1 = ri(rng, -9, 9);
      let r2 = ri(rng, -9, 9);
      if (r2 === r1) r2 = r1 === 9 ? -9 : r1 + 1;
      const a = ri(rng, 1, 12);
      const k = (ri(rng, 1, 9) || 1) * (rng() < 0.5 ? -1 : 1);
      const forms: [string, number[]][] = [
        [`${rootProduct(r1, r2)} = 0`, [r1, r2]],
        [`x${shiftX(k)} = 0`, [0, k]],
        [`x² ${MINUS} ${a * a} = 0`, [-a, a]],
        [`${poly([[1, 'x²'], [-k, 'x']])} = 0`, [0, k]],
      ];
      const [expr, roots] = forms[form];
      return { key: expr, body: [`${expr};  x = `, blank(4)], answer: rootsAnswer(roots) };
    },
  },
  {
    id: 'w10-diszkriminans', grade: 10, group: G_QUAD, title: 'Diszkrimináns, gyökök száma',
    gen: (rng) => {
      const a = pick(rng, [1, 1, 1, 2, -1, 3]);
      let b = ri(rng, -8, 8);
      let c = ri(rng, -9, 9);
      if (rng() < 0.2) {
        // D = 0: b = 2ak, c = ak²
        const k = ri(rng, 1, Math.abs(a) === 1 ? 5 : 3) * (rng() < 0.5 ? -1 : 1);
        [b, c] = [2 * a * k, a * k * k];
      }
      const D = b * b - 4 * a * c;
      const p = `${poly([[a, 'x²'], [b, 'x'], [c, '']])} = 0`;
      if (rng() < 0.5) return { key: textKey(['D', a, b, c]), body: [`${p};  D = `, blank(2)], answer: [`D = ${num(D)}`] };
      const count = D > 0 ? 2 : D === 0 ? 1 : 0;
      return { key: textKey(['n', a, b, c]), body: [`${p};  valós gyökök száma: `, blank(1.4)], answer: [`${count} (D = ${num(D)})`] };
    },
  },
  {
    id: 'w10-megoldokeplet', grade: 10, group: G_QUAD, title: 'Megoldóképlet', instruction: 'Oldd meg!',
    gen: (rng) => {
      for (;;) {
        const a = pick(rng, [1, 1, 1, 1, 2, -1]);
        const r1 = ri(rng, -7, 9);
        const r2 = ri(rng, -7, 9);
        if (r1 === r2 || (r1 === 0 && rng() < 0.7) || (r2 === 0 && rng() < 0.7)) continue;
        const b = -a * (r1 + r2);
        const c = a * r1 * r2;
        if (Math.abs(c) > 60) continue;
        const expr = `${poly([[a, 'x²'], [b, 'x'], [c, '']])} = 0`;
        return { key: expr, body: [`${expr};  x = `, blank(4)], answer: rootsAnswer([r1, r2]) };
      }
    },
  },
  {
    id: 'w10-viete', grade: 10, group: G_QUAD, title: 'Viète-formulák', instruction: 'Ne oldd meg, csak számolj!',
    gen: (rng) => {
      for (;;) {
        const b = ri(rng, -10, 10);
        const c = ri(rng, -15, 15);
        if (b * b - 4 * c <= 0 || b === 0 || c === 0) continue;
        return {
          key: textKey([b, c]),
          body: [`${poly([[1, 'x²'], [b, 'x'], [c, '']])} = 0:  `, X1, ' + ', X2, ' = ', blank(1.6), ',  ', X1, ' · ', X2, ' = ', blank(1.6)],
          answer: [X1, ' + ', X2, ` = ${num(-b)},  `, X1, ' · ', X2, ` = ${num(c)}`],
        };
      }
    },
  },

  // ─── Egyenletek, egyenlőtlenségek ──────────────────────────────────────
  {
    id: 'w10-egyenletrendszer', grade: 10, group: G_EQ, title: 'Egyenletrendszer', instruction: 'Oldd meg!',
    gen: (rng) => {
      for (;;) {
        const x = ri(rng, -4, 8);
        const y = ri(rng, -4, 8);
        const a1 = pick(rng, [1, 1, 2, 3]);
        const b1 = pick(rng, [1, 1, -1, 2, -2]);
        const a2 = pick(rng, [1, 1, 2, -1]);
        const b2 = pick(rng, [-1, -1, 1, 3, -2]);
        if (a1 * b2 - a2 * b1 === 0) continue;
        const e1 = `${poly([[a1, 'x'], [b1, 'y']])} = ${num(a1 * x + b1 * y)}`;
        const e2 = `${poly([[a2, 'x'], [b2, 'y']])} = ${num(a2 * x + b2 * y)}`;
        return { key: `${e1}|${e2}`, body: [`${e1};   ${e2}`], answer: [`x = ${num(x)},  y = ${num(y)}`] };
      }
    },
  },
  {
    id: 'w10-egyenlotlenseg', grade: 10, group: G_EQ, title: 'Elsőfokú egyenlőtlenség', instruction: 'Oldd meg!',
    gen: (rng) => {
      const a = ri(rng, 2, 6) * (rng() < 0.35 ? -1 : 1);
      const b = ri(rng, -9, 9);
      const s = ri(rng, -6, 8);
      const rels = ['<', '>', '≤', '≥'];
      const ri0 = ri(rng, 0, 3);
      const flip = [1, 0, 3, 2];
      const rel2 = rels[a < 0 ? flip[ri0] : ri0];
      const expr = `${poly([[a, 'x'], [b, '']])} ${rels[ri0]} ${num(a * s + b)}`;
      return { key: expr, body: [`${expr};   `, blank(3)], answer: [`x ${rel2} ${num(s)}`] };
    },
  },
  {
    id: 'w10-masodfoku-egyenlotlenseg', grade: 10, group: G_EQ, title: 'Másodfokú egyenlőtlenség', instruction: 'Oldd meg!',
    gen: (rng) => {
      const r1 = ri(rng, -7, 5);
      const r2 = r1 + ri(rng, 1, 7);
      const rel = pick(rng, ['<', '>', '≤', '≥']);
      const expr = rng() < 0.6 || r1 + r2 !== 0
        ? `${rootProduct(r1, r2)} ${rel} 0`
        : `x² ${MINUS} ${r2 * r2} ${rel} 0`;
      const strict = rel === '<' || rel === '>';
      const inner = rel === '<' || rel === '≤';
      const lt = strict ? '<' : '≤';
      const gt = strict ? '>' : '≥';
      const answer = inner ? `${num(r1)} ${lt} x ${lt} ${num(r2)}` : `x ${lt} ${num(r1)} vagy x ${gt} ${num(r2)}`;
      return { key: expr, body: [`${expr};   `, blank(5)], answer: [answer] };
    },
  },
  {
    id: 'w10-gyokos', grade: 10, group: G_EQ, title: 'Gyökös egyenlet', instruction: 'Oldd meg!',
    gen: (rng) => {
      const b = ri(rng, 1, 8);
      const k = pick(rng, [1, 1, 1, 2, 3]);
      for (;;) {
        const c = ri(rng, -9, 12);
        const x = (b * b - c) / k;
        if (!Number.isInteger(x)) continue;
        const inside = poly([[k, 'x'], [c, '']]);
        return { key: textKey([k, c, b]), body: [sqrt(inside), ` = ${b};   x = `, blank(2)], answer: [`x = ${num(x)}`] };
      }
    },
  },

  // ─── Függvénytranszformációk ───────────────────────────────────────────
  {
    id: 'w10-parabola', grade: 10, group: G_FN, title: 'Másodfokú függvény',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const u = ri(rng, -6, 6);
      if (form === 1) {
        const k = ri(rng, 1, 5);
        const f = `f(x) = ${shiftX(u)}² ${MINUS} ${k * k}`;
        return { key: textKey([form, u, k]), body: [`${f};  zérushelyek: `, blank(3.6)], answer: [`x = ${num(u - k)} és x = ${num(u + k)}`] };
      }
      const v = ri(rng, -9, 9);
      const f = `f(x) = ${shiftX(u)}²${plusConst(v)}`;
      if (form === 0) return { key: textKey([form, u, v]), body: [`${f};  csúcspont: (`, blank(1.6), '; ', blank(1.6), ')'], answer: [`C${pt(u, v)}`] };
      const t = u + ri(rng, -3, 3);
      return { key: textKey([form, u, v, t]), body: [`${f};  f(${num(t)}) = `, blank(2)], answer: [num((t - u) ** 2 + v)] };
    },
  },
  {
    id: 'w10-grafikon', grade: 10, group: G_FN, title: 'Grafikonról a hozzárendelés', instruction: 'Add meg a hozzárendelési szabályt!',
    gen: (rng) => {
      const kind = ri(rng, 0, 2);
      const u = ri(rng, -2, 2);
      const v = kind === 1 ? ri(rng, 0, 3) : ri(rng, -3, 1);
      const x: [number, number] = [-5, 5];
      const y: [number, number] = [-4, 4];
      const f = kind === 0 ? (t: number) => (t - u) ** 2 + v : kind === 1 ? (t: number) => -((t - u) ** 2) + v : (t: number) => Math.abs(t - u) + v;
      const inner = kind === 2 ? `|${u === 0 ? 'x' : shiftX(u).slice(1, -1)}|` : `${shiftX(u)}²`;
      const rule = `f(x) = ${kind === 1 ? MINUS : ''}${inner}${plusConst(v)}`;
      const figure: CoordFigure = { kind: 'coords', x, y, segments: graphSegments(f, x, y), points: [{ x: u, y: v }] };
      return { key: textKey([kind, u, v]), figure, body: ['f(x) = ', blank(6)], answer: [rule] };
    },
  },

  // ─── Hasonlóság, kör ───────────────────────────────────────────────────
  {
    id: 'w10-hasonlo-oldal', grade: 10, group: G_GEO, title: 'Hasonló háromszögek oldalai', instruction: 'Számold ki a hiányzó oldalt (cm)!',
    gen: (rng) => {
      const base = pick(rng, [[2, 3, 4], [3, 4, 5], [4, 5, 6], [3, 5, 7], [4, 6, 7], [5, 6, 8], [2, 4, 5], [3, 6, 7], [4, 7, 8], [5, 7, 9]]);
      const [p, q] = pick(rng, [[2, 1], [3, 1], [3, 2], [5, 2], [4, 3], [5, 3], [1, 2], [2, 3]]);
      const t1 = base.map((s) => s * q);
      const t2 = base.map((s) => s * p);
      const hole = ri(rng, 0, 2);
      const shown: Inline = [];
      t2.forEach((s, i) => shown.push(...(i ? ['; '] : []), i === hole ? blank(1.6) : num(s)));
      return { key: textKey([...t1, ...t2, hole]), body: [`${t1.join('; ')}  és  `, ...shown], answer: [num(t2[hole])] };
    },
  },
  {
    id: 'w10-hasonlo-arany', grade: 10, group: G_GEO, title: 'Hasonlóság aránya, terület',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const l = ri(rng, 2, 5);
      if (form === 0) {
        const T = ri(rng, 2, 15);
        return { key: textKey([form, l, T]), body: [sub('T', 1), ` = ${T} cm²,  λ = ${l};  `, sub('T', 2), ' = ', blank(2)], answer: [`${num(l * l * T)} cm²`] };
      }
      if (form === 1) {
        const K = ri(rng, 6, 30);
        return { key: textKey([form, l, K]), body: [sub('K', 1), ` = ${K} cm,  λ = ${l};  `, sub('K', 2), ' = ', blank(2)], answer: [`${num(l * K)} cm`] };
      }
      let a = ri(rng, 1, 6);
      let b = ri(rng, 2, 7);
      if (a === b) b += 1;
      const g = gcd(a, b);
      [a, b] = [a / g, b / g];
      if (form === 2) return { key: textKey([form, a, b]), body: [`Oldalak aránya ${a} : ${b} → területek aránya: `, blank(2)], answer: [`${a * a} : ${b * b}`] };
      return { key: textKey([form, a, b]), body: [`Területek aránya ${a * a} : ${b * b} → oldalak aránya: `, blank(2)], answer: [`${a} : ${b}`] };
    },
  },
  {
    id: 'w10-magassagtetel', grade: 10, group: G_GEO, title: 'Magasságtétel',
    gen: (rng) => {
      const [p, q, m] = pick(rng, ALTITUDE_TRIPLES);
      const askM = rng() < 0.6;
      const figure: PolygonFigure = {
        kind: 'polygon',
        pts: [[0, 0], [p, 0], [p + q, 0], [p, m]],
        sides: [{ i: 0, text: [`${p}`] }, { i: 1, text: [askM ? `${q}` : 'q'] }],
        vertices: [{ i: 0, name: 'A' }, { i: 2, name: 'B' }, { i: 3, name: 'C' }],
        angles: [{ i: 3, right: true }],
        extra: [{ from: [p, 0], to: [p, m], text: [askM ? 'm' : `${m}`] }],
        h: 22,
      };
      return {
        key: textKey([p, q, askM ? 1 : 0]), figure,
        body: [askM ? 'm = ' : 'q = ', blank(2), ' cm'],
        answer: [`${askM ? 'm' : 'q'} = ${num(askM ? m : q)} cm`],
      };
    },
  },
  {
    id: 'w10-keruleti-szog', grade: 10, group: G_GEO, title: 'Középponti és kerületi szög',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const a = 2 * ri(rng, 15, 160);
        return { key: textKey([form, a]), body: [`Középponti szög ${a}°, a kerületi: `, blank(2)], answer: [`${a / 2}°`] };
      }
      if (form === 1) {
        const b = ri(rng, 12, 170);
        return { key: textKey([form, b]), body: [`Kerületi szög ${b}°, a középponti: `, blank(2)], answer: [`${2 * b}°`] };
      }
      const a = ri(rng, 20, 160);
      if (form === 2) return { key: textKey([form, a]), body: [`Húrnégyszög: α = ${a}°,  γ = `, blank(2)], answer: [`γ = ${180 - a}°`] };
      const t = ri(rng, 10, 80);
      return { key: textKey([form, t]), body: [`Thalész-kör, AB átmérő: α = ${t}°,  β = `, blank(2)], answer: [`β = ${90 - t}°`] };
    },
  },
  {
    id: 'w10-koriv', grade: 10, group: G_GEO, title: 'Körív, körcikk', instruction: 'Add meg π-vel kifejezve!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const r = ri(rng, 1, 12);
      if (form === 2) {
        const area = rng() < 0.5;
        return {
          key: textKey([form, r, area ? 1 : 0]), figure: { kind: 'circle', mode: 'r', label: [`${r} cm`] },
          body: [area ? 'T = ' : 'K = ', blank(2.4)],
          answer: [`${area ? 'T' : 'K'} = `, ...piInline(area ? r * r : 2 * r), area ? ' cm²' : ' cm'],
        };
      }
      const a = pick(rng, [30, 45, 60, 90, 120, 135, 150, 180, 240, 270, 300]);
      if (form === 0) return { key: textKey([form, r, a]), body: [`r = ${r} cm, α = ${a}°;  ív = `, blank(2.4)], answer: ['i = ', ...piInline(r * a, 180), ' cm'] };
      return { key: textKey([form, r, a]), body: [`r = ${r} cm, α = ${a}°;  körcikk: T = `, blank(2.4)], answer: ['T = ', ...piInline(r * r * a, 360), ' cm²'] };
    },
  },

  // ─── Logika, statisztika, valószínűség ─────────────────────────────────
  {
    id: 'w10-logika', grade: 10, group: G_LOGIC, title: 'Logikai műveletek', instruction: 'Igaz vagy hamis?',
    gen: (rng) => {
      if (rng() < 0.45) {
        const A = rng() < 0.5;
        const B = rng() < 0.5;
        const ops: [string, boolean][] = [
          ['A és B', A && B], ['A vagy B', A || B], ['nem A', !A], ['nem B', !B],
          ['ha A, akkor B', !A || B], ['A és nem B', A && !B], ['nem A vagy B', !A || B],
        ];
        const [op, v] = pick(rng, ops);
        const tv = (x: boolean) => (x ? 'igaz' : 'hamis');
        return { key: textKey(['ab', tv(A), tv(B), op]), body: [`A ${tv(A)}, B ${tv(B)}.  ${op}: `, blank(2)], answer: [tv(v)] };
      }
      const n = ri(rng, 2, 40);
      const props: [string, boolean][] = [
        [`${n} páros`, n % 2 === 0], [`${n} prím`, isPrime(n)], [`${n} osztható 3-mal`, n % 3 === 0],
        [`${n} > ${ri(rng, 5, 35)}`, false],
      ];
      props[3][1] = n > Number(props[3][0].split(' > ')[1]);
      const [[s1, v1], [s2, v2]] = shuffle(rng, props).slice(0, 2);
      const and = rng() < 0.5;
      return { key: textKey([s1, s2, and ? 1 : 0]), body: [`${s1} ${and ? 'és' : 'vagy'} ${s2}: `, blank(2)], answer: [(and ? v1 && v2 : v1 || v2) ? 'igaz' : 'hamis'] };
    },
  },
  {
    id: 'w10-statisztika', grade: 10, group: G_LOGIC, title: 'Átlag, medián, módusz, közepek',
    gen: (rng) => {
      if (rng() < 0.2) {
        const [a, b] = pick(rng, [[1, 4], [1, 9], [2, 8], [4, 9], [3, 12], [2, 18], [4, 16], [1, 16], [9, 16], [3, 27], [5, 20], [4, 25], [8, 18], [1, 25], [6, 24]]);
        return { key: textKey(['g', a, b]), body: [`${a} és ${b} mértani közepe: `, blank(2)], answer: [num(Math.sqrt(a * b))] };
      }
      return statTask(rng);
    },
  },
  {
    id: 'w10-valoszinuseg', grade: 10, group: G_LOGIC, title: 'Klasszikus valószínűség',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const [name, pred] = pick(rng, DICE_EVENTS);
        const n = [1, 2, 3, 4, 5, 6].filter(pred).length;
        return { key: textKey([form, name]), body: [`Kockadobás:  P(${name}) = `, blank(2)], answer: sfrac(n, 6) };
      }
      if (form === 1) {
        const k = ri(rng, 2, 6);
        const ge = rng() < 0.5;
        const n = ge ? 7 - k : k - 1;
        return { key: textKey([form, k, ge ? 1 : 0]), body: [`Kockadobás:  P(${ge ? 'legalább' : 'kisebb, mint'} ${k}) = `, blank(2)], answer: sfrac(n, 6) };
      }
      if (form === 2) {
        const [name, n] = pick(rng, [['két fej', 1], ['két írás', 1], ['egy fej, egy írás', 2], ['legalább egy fej', 3]] as const);
        return { key: textKey([form, name]), body: [`Két érme:  P(${name}) = `, blank(2)], answer: sfrac(n, 4) };
      }
      const r = ri(rng, 1, 9);
      const b = ri(rng, 1, 9);
      return { key: textKey([form, r, b]), body: [`${r} piros, ${b} kék golyó:  P(piros) = `, blank(2)], answer: sfrac(r, r + b) };
    },
  },
];
