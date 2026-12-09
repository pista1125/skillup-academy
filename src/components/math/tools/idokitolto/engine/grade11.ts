/**
 * 11. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 */
import type { Inline, MNode } from '@/lib/vectorPdf/types';
import type { CoordFigure, PolygonFigure, TaskType } from './types';
import { BOX, MINUS, blank, frac, gcd, num, pick, ri, shuffle } from './util';
import {
  eq, piInline, plusConst, poly, pt, root, sfrac, shiftX, simplifySqrt, sqrt, statTask, sub, sup, surd, textKey,
} from './grade10';

const G_POW = 'Hatvány, gyök';
const G_LOG = 'Logaritmus';
const G_TRIG = 'Trigonometria';
const G_COORD = 'Koordinátageometria';
const G_COMB = 'Kombinatorika, gráfok';
const G_NUM = 'Számelmélet';
const G_STAT = 'Statisztika, valószínűség';

/** log alsó indexszel; a 10-es alapú logaritmus jele lg. */
const logOf = (b: number): MNode => (b === 10 ? 'lg' : sub('log', num(b)));

/** Hatvány értéke a megoldókulcsba / a feladatba: negatív kitevőnél tört. */
const powValue = (b: number, e: number): Inline => (e >= 0 ? [num(b ** e)] : [frac(1, b ** -e)]);

const LOG_MAX: Record<number, number> = { 2: 7, 3: 5, 4: 4, 5: 4, 10: 4 };

// Nevezetes szögfüggvény-értékek pontos alakban.
const SQ2_2: Inline = [{ t: 'frac', n: [sqrt(2)], d: ['2'] }];
const SQ3_2: Inline = [{ t: 'frac', n: [sqrt(3)], d: ['2'] }];
const SQ3_3: Inline = [{ t: 'frac', n: [sqrt(3)], d: ['3'] }];
const EXACT: [number, Inline][] = [
  [0, ['0']], [0.5, [frac(1, 2)]], [Math.SQRT2 / 2, SQ2_2], [Math.sqrt(3) / 2, SQ3_2],
  [1, ['1']], [Math.sqrt(3), [sqrt(3)]], [Math.sqrt(3) / 3, SQ3_3],
];
export function exactValue(v: number): Inline {
  const hit = EXACT.find(([x]) => Math.abs(x - Math.abs(v)) < 1e-9);
  if (!hit) throw new Error(`nem nevezetes érték: ${v}`);
  return v < -1e-9 ? [MINUS, ...hit[1]] : hit[1];
}

type TrigFn = 'sin' | 'cos' | 'tg';
export const trig = (f: TrigFn, deg: number) => {
  const r = (deg * Math.PI) / 180;
  const v = f === 'sin' ? Math.sin(r) : f === 'cos' ? Math.cos(r) : Math.tan(r);
  return Math.abs(v) < 1e-12 ? 0 : v;
};
const NICE_ANGLES = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];
const tgDefined = (deg: number) => deg % 180 !== 90;

const binom = (n: number, k: number) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

/** Ugyanannak a betűnek a több előfordulását figyelembe vevő sorrendszám. */
const arrangements = (word: string) => {
  const counts: Record<string, number> = {};
  for (const ch of word) counts[ch] = (counts[ch] ?? 0) + 1;
  return Object.values(counts).reduce((acc, c) => acc / fact(c), fact(word.length));
};

const WINDOW_X: [number, number] = [-5, 5];
const WINDOW_Y: [number, number] = [-4, 4];
const inWindow = (x: number, y: number) => x >= WINDOW_X[0] && x <= WINDOW_X[1] && y >= WINDOW_Y[0] && y <= WINDOW_Y[1];

/** y = (n/d)x + b alakú egyenes egyenlete. */
export function lineEq(n: number, d: number, b: number): Inline {
  const g = gcd(Math.abs(n), d) || 1;
  [n, d] = [n / g, d / g];
  if (n === 0) return [`y = ${num(b)}`];
  const rest = plusConst(b);
  if (d === 1) return [`y = ${poly([[n, 'x']])}${rest}`];
  return ['y = ', ...(n < 0 ? [MINUS] : []), frac(Math.abs(n), d), `x${rest}`];
}

function diceSumWays(pred: (s: number) => boolean) {
  let c = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (pred(a + b)) c++;
  return c;
}

export const GRADE11: TaskType[] = [
  // ─── Hatvány, gyök ─────────────────────────────────────────────────────
  {
    id: 'w11-hatvany-azonossag', grade: 11, group: G_POW, title: 'A hatványozás azonosságai', instruction: 'Pótold a kitevőt!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const v = pick(rng, ['a', 'x', 'b', '2', '3', '5']);
      const m = (ri(rng, 1, 8) || 1) * (rng() < 0.25 ? -1 : 1);
      const n = (ri(rng, 1, 6) || 1) * (rng() < 0.25 ? -1 : 1);
      const e = form === 0 ? m + n : form === 1 ? m - n : m * n;
      const pm = sup(v, num(m));
      const left: Inline = form === 2 ? [sup(['(', pm, ')'], num(n))] : [pm, form === 0 ? ' · ' : ' : ', sup(v, num(n))];
      return { key: textKey([form, v, m, n]), body: [...left, ' = ', sup(v, [BOX])], answer: [sup(v, num(e))] };
    },
  },
  {
    id: 'w11-nedik-gyok', grade: 11, group: G_POW, title: 'n-edik gyök',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const n = pick(rng, [3, 3, 4, 5]);
        const r = ri(rng, 1, n === 3 ? 6 : 3) * (n % 2 && rng() < 0.3 ? -1 : 1);
        const v = r ** n;
        return { key: textKey([form, n, r]), ...eq(root(n, v < 0 ? `${MINUS}${num(-v)}` : num(v)), r) };
      }
      if (form === 1) {
        const n = pick(rng, [3, 3, 4]);
        const r = ri(rng, 2, n === 3 ? 5 : 3);
        const k = ri(rng, 1, n - 1);
        const t = rng() < 0.3 ? 2 : 1;
        const a = r ** k;
        const b = r ** (n - k) * t ** n;
        if (b > 400) return { key: textKey([form, n, r, k]), ...eq([...root(n, a), ' · ', ...root(n, r ** (n - k))], r) };
        return { key: textKey([form, n, r, k, t]), ...eq([...root(n, a), ' · ', ...root(n, b)], r * t) };
      }
      const n = ri(rng, 2, 5);
      const k = ri(rng, 1, 7);
      const g = gcd(k, n);
      const exp: Inline = n / g === 1 ? [num(k / g)] : [frac(k / g, n / g)];
      return { key: textKey([form, n, k]), body: [...root(n, k === 1 ? 'x' : [sup('x', String(k))]), ' = ', sup('x', [BOX])], answer: [sup('x', exp)] };
    },
  },

  // ─── Logaritmus ────────────────────────────────────────────────────────
  {
    id: 'w11-log-ertek', grade: 11, group: G_LOG, title: 'Logaritmus kiszámítása',
    gen: (rng) => {
      const form = pick(rng, [0, 0, 1, 2]);
      if (form === 2) {
        // log_B r^q, ahol B = r^p
        const [B, r, p] = pick(rng, [[4, 2, 2], [8, 2, 3], [16, 2, 4], [9, 3, 2], [27, 3, 3], [25, 5, 2], [100, 10, 2]]);
        const q = pick(rng, [1, 1, 2, 3].filter((x) => r ** x <= 125 && x % p !== 0));
        const arg: Inline = rng() < 0.3 && q === 1 && p === 2 ? [sqrt(B)] : [num(r ** q)];
        return { key: textKey([form, B, inlineKey(arg)]), ...eq([sub('log', num(B)), ' ', ...arg], sfrac(q, p), 2) };
      }
      const b = pick(rng, [2, 3, 4, 5, 10]);
      const e = form === 0 ? ri(rng, 0, LOG_MAX[b]) : -ri(rng, 1, 3);
      return { key: textKey([form, b, e]), ...eq([logOf(b), ' ', ...powValue(b, e)], e) };
    },
  },
  {
    id: 'w11-log-definicio', grade: 11, group: G_LOG, title: 'A logaritmus definíciója', instruction: 'Mennyi az x?',
    gen: (rng) => {
      const form = ri(rng, 0, 1);
      if (form === 0) {
        const b = pick(rng, [2, 3, 4, 5, 10]);
        const e = ri(rng, -2, Math.min(LOG_MAX[b], 4));
        return { key: textKey([form, b, e]), body: [logOf(b), ` x = ${num(e)};   x = `, blank(2)], answer: ['x = ', ...powValue(b, e)] };
      }
      const r = ri(rng, 2, 7);
      const e = ri(rng, 2, r <= 3 ? 4 : r <= 5 ? 3 : 2);
      return { key: textKey([form, r, e]), body: [sub('log', 'x'), ` ${num(r ** e)} = ${e};   x = `, blank(2)], answer: [`x = ${r}`] };
    },
  },
  {
    id: 'w11-log-azonossag', grade: 11, group: G_LOG, title: 'A logaritmus azonosságai',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const b = pick(rng, [2, 3, 6, 10]);
      if (form === 0) {
        const k = ri(rng, 2, b === 2 ? 5 : 3);
        const total = b ** k;
        const divs: number[] = [];
        for (let m = 2; m < total; m++) if (total % m === 0 && m * m <= total) divs.push(m);
        const m = pick(rng, divs);
        return { key: textKey([form, b, m, k]), ...eq([logOf(b), ` ${num(m)} + `, logOf(b), ` ${num(total / m)}`], k) };
      }
      if (form === 1) {
        const m = pick(rng, [3, 5, 6, 7, 9, 12].filter((x) => x % b !== 0));
        const k = ri(rng, 1, b === 2 ? 4 : 2);
        return { key: textKey([form, b, m, k]), ...eq([logOf(b), ` ${num(m * b ** k)} ${MINUS} `, logOf(b), ` ${num(m)}`], k) };
      }
      if (form === 2) {
        const N = ri(rng, 2, 20);
        const bb = pick(rng, [2, 3, 5, 10]);
        return { key: textKey([form, bb, N]), ...eq([sup(num(bb), [logOf(bb), ` ${N}`])], N) };
      }
      const bb = pick(rng, [2, 3, 10]);
      const e = ri(rng, 1, bb === 2 ? 3 : 2);
      const p = ri(rng, 2, 6);
      return { key: textKey([form, bb, e, p]), ...eq([logOf(bb), ' ', sup(num(bb ** e), String(p))], e * p) };
    },
  },
  {
    id: 'w11-exp-log-egyenlet', grade: 11, group: G_LOG, title: 'Exponenciális, logaritmusos egyenlet', instruction: 'Oldd meg!',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      if (form === 0 || form === 1) {
        const b = pick(rng, [2, 3, 5, 10]);
        const e = ri(rng, -2, Math.min(LOG_MAX[b], 5));
        const c = form === 1 ? (ri(rng, 1, 4) || 1) * (rng() < 0.5 ? -1 : 1) : 0;
        return {
          key: textKey([form, b, e, c]),
          body: [sup(num(b), `x${plusConst(c)}`), ' = ', ...powValue(b, e), ';   x = ', blank(2)],
          answer: [`x = ${num(e - c)}`],
        };
      }
      if (form === 2) {
        const [r, p] = pick(rng, [[2, 2], [2, 3], [3, 2], [3, 3], [5, 2], [2, 4]]);
        const q = pick(rng, [1, 2, 3, 4, 5].filter((x) => x % p !== 0 && r ** x <= 250));
        return { key: textKey([form, r, p, q]), body: [sup(num(r ** p), 'x'), ` = ${num(r ** q)};   x = `, blank(2)], answer: ['x = ', ...sfrac(q, p)] };
      }
      if (form === 3) {
        const b = pick(rng, [2, 3, 5]);
        const e = ri(rng, 0, b === 2 ? 5 : 3);
        const c = ri(rng, -6, 6);
        return { key: textKey([form, b, e, c]), body: [logOf(b), `(x${plusConst(c)}) = ${e};   x = `, blank(2)], answer: [`x = ${num(b ** e - c)}`] };
      }
      const e = ri(rng, -2, 4);
      return { key: textKey([form, e]), body: [`lg x = ${num(e)};   x = `, blank(2)], answer: [`x = ${num(10 ** e)}`] };
    },
  },

  // ─── Trigonometria ─────────────────────────────────────────────────────
  {
    id: 'w11-fok-radian', grade: 11, group: G_TRIG, title: 'Fok és radián', instruction: 'Váltsd át!',
    gen: (rng) => {
      const deg = pick(rng, [15, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360, 540, 720]);
      if (rng() < 0.5) return { key: textKey(['r', deg]), body: [`${deg}° = `, blank(2.2), ' rad'], answer: [...piInline(deg, 180)] };
      return { key: textKey(['d', deg]), body: [...piInline(deg, 180), ' = ', blank(2.2), '°'], answer: [`${deg}°`] };
    },
  },
  {
    id: 'w11-nevezetes-szogek', grade: 11, group: G_TRIG, title: 'Nevezetes szögek szögfüggvényei', instruction: 'Pontos értéket adj meg!',
    gen: (rng) => {
      const f = pick(rng, ['sin', 'cos', 'tg'] as const);
      const deg = pick(rng, [0, 30, 45, 60, 90, 120, 135, 150, 180].filter((d) => f !== 'tg' || tgDefined(d)));
      const rad = rng() < 0.3 && deg > 0;
      const arg: Inline = rad ? piInline(deg, 180) : [`${deg}°`];
      return { key: textKey([f, deg, rad ? 1 : 0]), ...eq([`${f} `, ...arg], exactValue(trig(f, deg)), 2.2) };
    },
  },
  {
    id: 'w11-derekszogu', grade: 11, group: G_TRIG, title: 'Derékszögű háromszög oldalai', instruction: 'Pontos értéket adj meg!',
    gen: (rng) => {
      const alpha = pick(rng, [30, 45, 60]);
      const r = (alpha * Math.PI) / 180;
      // A csúcs (α), C derékszög, B; a = CB (szemközti), b = AC (melletti), c = AB (átfogó)
      const k = ri(rng, 1, 8);
      // Oldalak k egységben, [együttható, gyökjel alatti szám] alakban
      const sides: Record<'a' | 'b' | 'c', [number, number]> = alpha === 45
        ? { a: [k, 1], b: [k, 1], c: [k, 2] }
        : alpha === 30
          ? { a: [k, 1], b: [k, 3], c: [2 * k, 1] }
          : { a: [k, 3], b: [k, 1], c: [2 * k, 1] };
      const names = (['a', 'b', 'c'] as const).filter((n) => sides[n][1] === 1);
      const given = pick(rng, names);
      const ask = pick(rng, (['a', 'b', 'c'] as const).filter((n) => n !== given));
      const label = (n: 'a' | 'b' | 'c'): Inline => (n === given ? [`${num(sides[n][0])} cm`] : n === ask ? ['x'] : []);
      const figure: PolygonFigure = {
        kind: 'polygon',
        pts: [[0, 0], [Math.cos(r), 0], [Math.cos(r), Math.sin(r)]],
        sides: [{ i: 0, text: label('b') }, { i: 1, text: label('a') }, { i: 2, text: label('c') }].filter((s) => s.text.length),
        angles: [{ i: 0, text: [`${alpha}°`] }, { i: 1, right: true }],
        h: 22,
      };
      return {
        key: textKey([alpha, k, given, ask]), figure,
        body: ['x = ', blank(2.4), ' cm'],
        answer: ['x = ', ...surd(sides[ask][0], sides[ask][1]), ' cm'],
      };
    },
  },
  {
    id: 'w11-trig-egyenlet', grade: 11, group: G_TRIG, title: 'Egyszerű trigonometrikus egyenlet', instruction: 'Add meg az összes megoldást!',
    gen: (rng) => {
      const f = pick(rng, ['sin', 'cos', 'tg'] as const);
      const R = pick(rng, [180, 360]);
      const pool = NICE_ANGLES.filter((d) => d <= R && (f !== 'tg' || tgDefined(d)));
      const v = trig(f, pick(rng, pool));
      const sols = pool.filter((d) => Math.abs(trig(f, d) - v) < 1e-9);
      const list = sols.map((d) => `${d}°`);
      const answer = list.length === 1 ? `x = ${list[0]}` : `x = ${list.slice(0, -1).join(', ')} vagy ${list[list.length - 1]}`;
      return {
        key: textKey([f, R, v.toFixed(6)]),
        body: [`${f} x = `, ...exactValue(v), `,   0° ≤ x ≤ ${R}°`],
        answer: [answer],
      };
    },
  },
  {
    id: 'w11-terulet-szinusz', grade: 11, group: G_TRIG, title: 'Háromszög területe szögfüggvénnyel', instruction: 'T = ab·sin γ / 2',
    gen: (rng) => {
      const g = pick(rng, [30, 150, 90, 60, 120, 45, 135]);
      const half = g === 30 || g === 150;
      let a = ri(rng, 2, 12);
      let b = ri(rng, 2, 12);
      while (g !== 90 && (a * b) % 4) [a, b] = [ri(rng, 2, 12), ri(rng, 2, 12)];
      const T: Inline = g === 90 ? sfrac(a * b, 2)
        : half ? [num((a * b) / 4)]
          : surd((a * b) / 4, g === 45 || g === 135 ? 2 : 3);
      const r = (g * Math.PI) / 180;
      const figure: PolygonFigure = {
        kind: 'polygon',
        pts: [[0, 0], [a, 0], [b * Math.cos(r), b * Math.sin(r)]],
        sides: [{ i: 0, text: [`${a} cm`] }, { i: 2, text: [`${b} cm`] }],
        angles: [g === 90 ? { i: 0, right: true } : { i: 0, text: [`${g}°`] }],
        vertices: [{ i: 0, name: 'C' }, { i: 1, name: 'B' }, { i: 2, name: 'A' }],
        h: 20,
      };
      return { key: textKey([g, a, b]), figure, body: ['T = ', blank(2.4), ' cm²'], answer: ['T = ', ...T, ' cm²'] };
    },
  },

  // ─── Koordinátageometria ───────────────────────────────────────────────
  {
    id: 'w11-tavolsag', grade: 11, group: G_COORD, title: 'Két pont távolsága',
    gen: (rng) => {
      for (;;) {
        const [dx0, dy0] = rng() < 0.5 ? pick(rng, [[3, 4], [4, 3], [6, 8], [8, 6]]) : [ri(rng, 1, 6), ri(rng, 1, 6)];
        const dx = dx0 * (rng() < 0.5 ? -1 : 1);
        const dy = dy0 * (rng() < 0.5 ? -1 : 1);
        const ax = ri(rng, -5, 5);
        const ay = ri(rng, -4, 4);
        if (!inWindow(ax + dx, ay + dy)) continue;
        const [k, s] = simplifySqrt(dx * dx + dy * dy);
        const figure: CoordFigure = {
          kind: 'coords', x: WINDOW_X, y: WINDOW_Y,
          points: [{ x: ax, y: ay, name: 'A' }, { x: ax + dx, y: ay + dy, name: 'B' }],
        };
        return {
          key: textKey([ax, ay, dx, dy]), figure,
          body: [`A${pt(ax, ay)},  B${pt(ax + dx, ay + dy)};   AB = `, blank(2)],
          answer: ['AB = ', ...surd(k, s)],
        };
      }
    },
  },
  {
    id: 'w11-felezopont', grade: 11, group: G_COORD, title: 'Szakasz felezőpontja',
    gen: (rng) => {
      const [ax, ay, bx, by] = [ri(rng, -9, 9), ri(rng, -9, 9), ri(rng, -9, 9), ri(rng, -9, 9)];
      return {
        key: textKey([ax, ay, bx, by]),
        body: [`A${pt(ax, ay)},  B${pt(bx, by)};   F(`, blank(1.6), '; ', blank(1.6), ')'],
        answer: [`F${pt((ax + bx) / 2, (ay + by) / 2)}`],
      };
    },
  },
  {
    id: 'w11-meredekseg', grade: 11, group: G_COORD, title: 'Meredekség', instruction: 'Mennyi az egyenes meredeksége?',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const [ax, ay, bx, by] = [ri(rng, -6, 6), ri(rng, -6, 6), ri(rng, -6, 6), ri(rng, -6, 6)];
        if (ax === bx) return { key: textKey([form, ax, ay, ax + 1, by]), body: [`P${pt(ax, ay)},  Q${pt(ax + 1, by)};   m = `, blank(2)], answer: ['m = ', ...sfrac(by - ay, 1)] };
        return { key: textKey([form, ax, ay, bx, by]), body: [`P${pt(ax, ay)},  Q${pt(bx, by)};   m = `, blank(2)], answer: ['m = ', ...sfrac(by - ay, bx - ax)] };
      }
      if (form === 1) {
        const m = (ri(rng, 1, 6) || 1) * (rng() < 0.5 ? -1 : 1);
        const b = ri(rng, -9, 9);
        return { key: textKey([form, m, b]), body: [`y = ${poly([[m, 'x'], [b, '']])};   m = `, blank(2)], answer: [`m = ${num(m)}`] };
      }
      const a = (ri(rng, 1, 5) || 1) * (rng() < 0.5 ? -1 : 1);
      const b = ri(rng, 1, 4) * (rng() < 0.3 ? -1 : 1);
      const c = ri(rng, -9, 9);
      return { key: textKey([form, a, b, c]), body: [`${poly([[a, 'x'], [b, 'y']])} = ${num(c)};   m = `, blank(2)], answer: ['m = ', ...sfrac(-a, b)] };
    },
  },
  {
    id: 'w11-egyenes', grade: 11, group: G_COORD, title: 'Az egyenes egyenlete', instruction: 'Írd fel az egyenes egyenletét!',
    gen: (rng) => {
      if (rng() < 0.55) {
        for (;;) {
          const [n, d] = pick(rng, [[1, 1], [2, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2], [3, 1], [-3, 1], [0, 1], [1, 3], [-1, 3]]);
          const b = ri(rng, -3, 3);
          const s = rng() < 0.5 ? -1 : 1;
          const p2: [number, number] = [s * d, b + s * n];
          if (!inWindow(p2[0], p2[1])) continue;
          const figure: CoordFigure = {
            kind: 'coords', x: WINDOW_X, y: WINDOW_Y, lines: [{ m: n / d, b }],
            points: [{ x: 0, y: b }, { x: p2[0], y: p2[1] }],
          };
          return { key: textKey(['g', n, d, b]), figure, body: ['e:  ', blank(5)], answer: lineEq(n, d, b) };
        }
      }
      const m = (ri(rng, 1, 4) || 1) * (rng() < 0.5 ? -1 : 1);
      const x0 = ri(rng, -5, 5);
      const y0 = ri(rng, -6, 6);
      return { key: textKey(['p', m, x0, y0]), body: [`m = ${num(m)},  P${pt(x0, y0)};   `, blank(5)], answer: lineEq(m, 1, y0 - m * x0) };
    },
  },
  {
    id: 'w11-kor-egyenlet', grade: 11, group: G_COORD, title: 'A kör egyenlete',
    gen: (rng) => {
      const u = ri(rng, -6, 6);
      const v = ri(rng, -6, 6);
      const r = ri(rng, 1, 9);
      const eqText = `${shiftX(u)}² + ${shiftX(v, 'y')}² = ${r * r}`;
      if (rng() < 0.6) {
        return { key: textKey(['k', u, v, r]), body: [`${eqText};   K(`, blank(1.4), '; ', blank(1.4), '),  r = ', blank(1.4)], answer: [`K${pt(u, v)},  r = ${r}`] };
      }
      return { key: textKey(['e', u, v, r]), body: [`K${pt(u, v)},  r = ${r}:   `, blank(6)], answer: [eqText] };
    },
  },
  {
    id: 'w11-vektor', grade: 11, group: G_COORD, title: 'Vektorok koordinátái',
    gen: (rng) => {
      const [a1, a2, b1, b2] = [ri(rng, -6, 6), ri(rng, -6, 6), ri(rng, -6, 6), ri(rng, -6, 6)];
      const form = ri(rng, 0, 3);
      const k = pick(rng, [2, 3, 4, -2, -3]);
      const [label, r]: [string, [number, number]] = form === 0 ? ['a + b', [a1 + b1, a2 + b2]]
        : form === 1 ? [`a ${MINUS} b`, [a1 - b1, a2 - b2]]
          : form === 2 ? [`${num(k)}a`, [k * a1, k * a2]]
            : ['2a + b', [2 * a1 + b1, 2 * a2 + b2]];
      const pre = form === 2 ? `a${pt(a1, a2)};   ` : `a${pt(a1, a2)},  b${pt(b1, b2)};   `;
      return { key: textKey([form, a1, a2, form === 2 ? k : b1, form === 2 ? 0 : b2]), body: [`${pre}${label} = (`, blank(1.4), '; ', blank(1.4), ')'], answer: [`${label} = ${pt(r[0], r[1])}`] };
    },
  },

  // ─── Kombinatorika, gráfok ─────────────────────────────────────────────
  {
    id: 'w11-faktorialis', grade: 11, group: G_COMB, title: 'Faktoriális',
    gen: (rng) => {
      if (rng() < 0.45) {
        const n = ri(rng, 0, 8);
        return { key: textKey(['f', n]), ...eq(`${n}!`, fact(n), 3) };
      }
      const n = ri(rng, 4, 15);
      const k = n - ri(rng, 1, n > 10 ? 2 : 3);
      return { key: textKey(['q', n, k]), ...eq([frac(`${n}!`, `${k}!`)], fact(n) / fact(k), 3) };
    },
  },
  {
    id: 'w11-kivalasztas', grade: 11, group: G_COMB, title: 'Kiválasztás (sorrend nélkül)',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const n = ri(rng, 4, 12);
        const k = ri(rng, 2, Math.min(4, n - 1));
        if (binom(n, k) > 500) return { key: textKey([form, n, 2]), body: [`Hány ${2} fős csapat választható ${n} főből? `, blank(2)], answer: [num(binom(n, 2))] };
        return { key: textKey([form, n, k]), body: [`Hány ${k} fős csapat választható ${n} főből? `, blank(2)], answer: [num(binom(n, k))] };
      }
      const n = ri(rng, form === 3 ? 4 : 3, form === 3 ? 14 : 20);
      if (form === 1) return { key: textKey([form, n]), body: [`${n} ember mindenkivel kezet fog. Kézfogás: `, blank(2)], answer: [num(binom(n, 2))] };
      if (form === 2) return { key: textKey([form, n]), body: [`${n} pontot páronként összekötünk. Szakasz: `, blank(2)], answer: [num(binom(n, 2))] };
      return { key: textKey([form, n]), body: [`Hány átlója van egy ${n}-szögnek? `, blank(2)], answer: [num((n * (n - 3)) / 2)] };
    },
  },
  {
    id: 'w11-sorrend', grade: 11, group: G_COMB, title: 'Sorrendek, ismétléses esetek',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const n = ri(rng, 3, 7);
        return { key: textKey([form, n]), body: [`Hányféle sorrendben állhat sorba ${n} ember? `, blank(2)], answer: [num(fact(n))] };
      }
      if (form === 1) {
        const n = ri(rng, 4, 10);
        return { key: textKey([form, n]), body: [`${n} futóból hányféle lehet a dobogó? `, blank(2)], answer: [num(n * (n - 1) * (n - 2))] };
      }
      if (form === 2) {
        const m = ri(rng, 2, 4);
        const k = ri(rng, 2, 4);
        const digits = Array.from({ length: m }, (_, i) => String(i + 1));
        const list = `${digits.slice(0, -1).join(', ')} vagy ${digits[m - 1]}`;
        return { key: textKey([form, m, k]), body: [`Hány ${k} jegyű szám minden jegye ${list}? `, blank(2)], answer: [num(m ** k)] };
      }
      const w = pick(rng, ['KÉP', 'KERT', 'ALMA', 'TOLL', 'PAPA', 'ANNA', 'MATEK', 'KÖNYV', 'KATA', 'SAJT', 'BABA', 'LEVES']);
      const art = 'AEIOUÁÉÍÓÖŐÚÜŰ'.includes(w[0]) ? 'az' : 'a';
      return { key: textKey([form, w]), body: [`Hány sorrendje van ${art} ${w} betűinek? `, blank(2)], answer: [num(arrangements(w))] };
    },
  },
  {
    id: 'w11-graf', grade: 11, group: G_COMB, title: 'Gráfok élei, fokszámai',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const n = ri(rng, 3, 14);
        return { key: textKey([form, n]), body: [`${n} csúcsú teljes gráf éleinek száma: `, blank(2)], answer: [num(binom(n, 2))] };
      }
      if (form === 1) {
        for (;;) {
          const n = ri(rng, 4, 6);
          const deg = Array(n).fill(0);
          let e = 0;
          for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rng() < 0.5) { deg[i]++; deg[j]++; e++; }
          if (e < 2) continue;
          deg.sort((a, b) => b - a);
          return { key: textKey([form, ...deg]), body: [`Fokszámok: ${deg.join(', ')}. Élek száma: `, blank(2)], answer: [num(e)] };
        }
      }
      if (form === 2) {
        const n = ri(rng, 4, 30);
        return { key: textKey([form, n]), body: [`Egy ${n} csúcsú fa éleinek száma: `, blank(2)], answer: [num(n - 1)] };
      }
      for (;;) {
        const n = ri(rng, 4, 12);
        const d = ri(rng, 2, Math.min(6, n - 1));
        if ((n * d) % 2) continue;
        return { key: textKey([form, n, d]), body: [`${n} csúcs, mindegyik ${d} fokú. Élek: `, blank(2)], answer: [num((n * d) / 2)] };
      }
    },
  },

  // ─── Számelmélet ───────────────────────────────────────────────────────
  {
    id: 'w11-szamrendszer', grade: 11, group: G_NUM, title: 'Számrendszerek', instruction: 'Váltsd át!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const n = ri(rng, 5, 63);
        return { key: textKey([form, n]), ...eq([sub(n.toString(2), 2)], n, 2) };
      }
      if (form === 1) {
        const n = ri(rng, 5, 40);
        return { key: textKey([form, n]), body: [`${n} = `, blank(3), ' (kettes számrendszerben)'], answer: [sub(n.toString(2), 2)] };
      }
      const b = pick(rng, [3, 5, 8]);
      const n = ri(rng, b + 1, b === 8 ? 120 : 80);
      return { key: textKey([form, b, n]), ...eq([sub(n.toString(b), b)], n, 2) };
    },
  },
  {
    id: 'w11-lnko-lkkt', grade: 11, group: G_NUM, title: 'Legnagyobb közös osztó, lkkt',
    gen: (rng) => {
      for (;;) {
        const g = ri(rng, 2, 12);
        const [x, y] = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
        if (gcd(x, y) !== 1 || g * Math.max(x, y) > 120) continue;
        const [a, b] = [g * x, g * y];
        if (rng() < 0.5) return { key: textKey(['n', a, b]), ...eq(`lnko(${a}; ${b})`, g) };
        return { key: textKey(['k', a, b]), ...eq(`lkkt(${a}; ${b})`, g * x * y) };
      }
    },
  },

  // ─── Statisztika, valószínűség ─────────────────────────────────────────
  {
    id: 'w11-statisztika', grade: 11, group: G_STAT, title: 'Statisztikai jellemzők, szórás',
    gen: (rng) => {
      if (rng() < 0.7) return statTask(rng);
      for (;;) {
        const M = ri(rng, 4, 14);
        const k = ri(rng, 2, 3);
        const devs = Array.from({ length: k }, () => ri(rng, 1, 4));
        const s2 = devs.reduce((a, d) => a + d * d, 0) / k;
        if (!Number.isInteger(s2)) continue;
        const data = shuffle(rng, devs.flatMap((d) => [M - d, M + d]));
        const [c, s] = simplifySqrt(s2);
        return { key: textKey(['s', ...data]), body: [`Adatok: ${data.join(', ')}. Szórás: `, blank(2)], answer: surd(c, s) };
      }
    },
  },
  {
    id: 'w11-valoszinuseg', grade: 11, group: G_STAT, title: 'Valószínűség',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const s = ri(rng, 2, 12);
        return { key: textKey([form, s]), body: [`Két kockával:  P(összeg = ${s}) = `, blank(2)], answer: sfrac(diceSumWays((x) => x === s), 36) };
      }
      if (form === 1) {
        const s = ri(rng, 3, 11);
        const ge = rng() < 0.5;
        return {
          key: textKey([form, s, ge ? 1 : 0]),
          body: [`Két kockával:  P(összeg ${ge ? '≥' : '≤'} ${s}) = `, blank(2)],
          answer: sfrac(diceSumWays((x) => (ge ? x >= s : x <= s)), 36),
        };
      }
      if (form === 2) {
        const r = ri(rng, 2, 6);
        const b = ri(rng, 2, 5);
        const ev = pick(rng, ['2 piros', '2 kék', '1 piros, 1 kék']);
        const good = ev === '2 piros' ? binom(r, 2) : ev === '2 kék' ? binom(b, 2) : r * b;
        return { key: textKey([form, r, b, ev]), body: [`${r} piros, ${b} kék; 2-t húzunk:  P(${ev}) = `, blank(2)], answer: sfrac(good, binom(r + b, 2)) };
      }
      const k = ri(rng, 0, 4);
      if (k === 4) return { key: textKey([form, 'l']), body: ['3 érme:  P(legalább 1 fej) = ', blank(2)], answer: sfrac(7, 8) };
      return { key: textKey([form, k]), body: [`3 érme:  P(pontosan ${k} fej) = `, blank(2)], answer: sfrac(binom(3, k), 8) };
    },
  },
];

function inlineKey(x: Inline): string {
  return x.map((n) => (typeof n === 'string' ? n : n.t === 'sqrt' ? `r${n.of.join('')}` : '?')).join('');
}
