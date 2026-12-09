/**
 * 12. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 */
import type { Inline } from '@/lib/vectorPdf/types';
import type { TaskType } from './types';
import { MINUS, blank, frac, gcd, nakNek, num, pick, ri, shuffle } from './util';
import { piInline, plusConst, poly, sfrac, simplifySqrt, sub, sup, surd, textKey, X1, X2 } from './grade10';

const G_ARITH = 'Számtani sorozat';
const G_GEOM = 'Mértani sorozat';
const G_SEQ = 'Sorozatok megadása';
const G_SOLID = 'Térgeometria';
const G_STAT = 'Statisztika, valószínűség';
const G_MONEY = 'Százalék, pénzügyek';
const G_REVIEW = 'Rendszerező összefoglalás';

const a = (i: number | string) => sub('a', String(i));
const S = (i: number | string) => sub('S', String(i));
const ask = (x: Inline): Inline => [...x, ' = ', blank(2.2)];

const binom = (n: number, k: number) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

/** Szám és mértékegység: „V = 36π cm³”. */
const piAnswer = (name: string, n: number, d: number, unit: string): Inline => [`${name} = `, ...piInline(n, d), ` ${unit}`];

const CONE_TRIPLES: [number, number, number][] = [
  [3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17],
];

const GRADE_NAMES: Record<number, string> = { 1: '1-es', 2: '2-es', 3: '3-as', 4: '4-es', 5: '5-ös' };

export const GRADE12: TaskType[] = [
  // ─── Számtani sorozat ──────────────────────────────────────────────────
  {
    id: 'w12-szamtani-n', grade: 12, group: G_ARITH, title: 'Számtani sorozat n-edik tagja',
    gen: (rng) => {
      const a1 = ri(rng, -10, 15);
      const d = (ri(rng, 1, 6) || 1) * (rng() < 0.3 ? -1 : 1);
      const n = ri(rng, 5, 30);
      return { key: textKey([a1, d, n]), body: [a(1), ` = ${num(a1)},  d = ${num(d)};   `, ...ask([a(n)])], answer: [a(n), ` = ${num(a1 + (n - 1) * d)}`] };
    },
  },
  {
    id: 'w12-szamtani-d', grade: 12, group: G_ARITH, title: 'Számtani sorozat különbsége',
    gen: (rng) => {
      const a1 = ri(rng, -10, 15);
      const d = (ri(rng, 1, 7) || 1) * (rng() < 0.3 ? -1 : 1);
      const i = ri(rng, 2, 6);
      const j = i + ri(rng, 1, 6);
      const ai = a1 + (i - 1) * d;
      const aj = a1 + (j - 1) * d;
      const askD = rng() < 0.55;
      return {
        key: textKey([a1, d, i, j, askD ? 1 : 0]),
        body: [a(i), ` = ${num(ai)},  `, a(j), ` = ${num(aj)};   `, ...ask(askD ? ['d'] : [a(1)])],
        answer: askD ? [`d = ${num(d)}`] : [a(1), ` = ${num(a1)}`],
      };
    },
  },
  {
    id: 'w12-szamtani-osszeg', grade: 12, group: G_ARITH, title: 'Számtani sorozat összege',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const a1 = ri(rng, -5, 12);
        const d = ri(rng, 1, 5) * (rng() < 0.2 ? -1 : 1);
        const n = ri(rng, 5, 20);
        return { key: textKey([form, a1, d, n]), body: [a(1), ` = ${num(a1)},  d = ${num(d)};   `, ...ask([S(n)])], answer: [S(n), ` = ${num((n * (2 * a1 + (n - 1) * d)) / 2)}`] };
      }
      if (form === 1) {
        const n = ri(rng, 10, 100);
        return { key: textKey([form, n]), body: [`1 + 2 + 3 + ... + ${n} = `, blank(2.4)], answer: [num((n * (n + 1)) / 2)] };
      }
      if (form === 2) {
        const n = ri(rng, 5, 30);
        return { key: textKey([form, n]), body: [`1 + 3 + 5 + ... + ${2 * n - 1} = `, blank(2.4)], answer: [num(n * n)] };
      }
      const n = ri(rng, 4, 20);
      const a1 = ri(rng, -5, 20);
      const an = ri(rng, -5, 40);
      if ((n * (a1 + an)) % 2) return { key: textKey([form, a1, an + 1, n]), body: [a(1), ` = ${num(a1)},  `, a(n), ` = ${num(an + 1)};   `, ...ask([S(n)])], answer: [S(n), ` = ${num((n * (a1 + an + 1)) / 2)}`] };
      return { key: textKey([form, a1, an, n]), body: [a(1), ` = ${num(a1)},  `, a(n), ` = ${num(an)};   `, ...ask([S(n)])], answer: [S(n), ` = ${num((n * (a1 + an)) / 2)}`] };
    },
  },

  // ─── Mértani sorozat ───────────────────────────────────────────────────
  {
    id: 'w12-mertani-n', grade: 12, group: G_GEOM, title: 'Mértani sorozat n-edik tagja',
    gen: (rng) => {
      for (;;) {
        const half = rng() < 0.2;
        const a1 = half ? pick(rng, [16, 32, 48, 64, 80, 96, 128, 160]) : pick(rng, [1, 2, 3, 5, -1, -2, -3]);
        const q = half ? 0.5 : pick(rng, [2, 3, -2, -3, 4, 5, 10]);
        const n = ri(rng, 3, 7);
        const an = a1 * q ** (n - 1);
        if (!Number.isInteger(an) || Math.abs(an) > 5000) continue;
        const qShown: Inline = half ? [frac(1, 2)] : [num(q)];
        return { key: textKey([a1, q, n]), body: [a(1), ` = ${num(a1)},  q = `, ...qShown, ';   ', ...ask([a(n)])], answer: [a(n), ` = ${num(an)}`] };
      }
    },
  },
  {
    id: 'w12-mertani-q', grade: 12, group: G_GEOM, title: 'Mértani sorozat hányadosa',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const a1 = pick(rng, [1, 2, 3, 4, 5, -2, -3]);
      if (form === 0) {
        const q = pick(rng, [2, 3, 4, 5, -2, -3, -4]);
        const i = ri(rng, 1, 3);
        const ai = a1 * q ** (i - 1);
        return { key: textKey([form, a1, q, i]), body: [a(i), ` = ${num(ai)},  `, a(i + 1), ` = ${num(ai * q)};   `, ...ask(['q'])], answer: [`q = ${num(q)}`] };
      }
      if (form === 1) {
        const q = pick(rng, [2, 3, -2, -3]);
        return { key: textKey([form, a1, q]), body: [a(1), ` = ${num(a1)},  `, a(4), ` = ${num(a1 * q ** 3)};   `, ...ask(['q'])], answer: [`q = ${num(q)}`] };
      }
      const q = pick(rng, [2, 3, 4, 5, 10, -2, -3]);
      return { key: textKey([form, a1, q]), body: [a(2), ` = ${num(a1 * q)},  q = ${num(q)};   `, ...ask([a(1)])], answer: [a(1), ` = ${num(a1)}`] };
    },
  },
  {
    id: 'w12-mertani-osszeg', grade: 12, group: G_GEOM, title: 'Mértani sorozat összege',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        for (;;) {
          const a1 = pick(rng, [1, 2, 3, 5, -1, -2]);
          const q = pick(rng, [2, 3, -2, 4, 5]);
          const n = ri(rng, 3, 7);
          const s = (a1 * (q ** n - 1)) / (q - 1);
          if (Math.abs(s) > 5000) continue;
          return { key: textKey([form, a1, q, n]), body: [a(1), ` = ${num(a1)},  q = ${num(q)};   `, ...ask([S(n)])], answer: [S(n), ` = ${num(s)}`] };
        }
      }
      const b = form === 1 ? 2 : 3;
      const k = ri(rng, 3, b === 2 ? 10 : 6);
      return { key: textKey([form, k]), body: [`1 + ${b} + ${b * b} + ... + ${num(b ** k)} = `, blank(2.4)], answer: [num((b ** (k + 1) - 1) / (b - 1))] };
    },
  },

  // ─── Sorozatok megadása ────────────────────────────────────────────────
  {
    id: 'w12-sorozat-folytatas', grade: 12, group: G_SEQ, title: 'Folytasd a sorozatot!', instruction: 'Mi a következő tag?',
    gen: (rng) => {
      if (rng() < 0.55) {
        const a1 = ri(rng, -10, 20);
        const d = (ri(rng, 1, 9) || 1) * (rng() < 0.35 ? -1 : 1);
        const t = [0, 1, 2, 3].map((i) => a1 + i * d);
        return { key: textKey(['s', a1, d]), body: [`${t.map(num).join('; ')}; `, blank(2)], answer: [num(a1 + 4 * d)] };
      }
      const a1 = pick(rng, [1, 2, 3, 5, -1, -2, 4]);
      const q = pick(rng, [2, 3, -2, -3, 5, 10]);
      const t = [0, 1, 2, 3].map((i) => a1 * q ** i);
      return { key: textKey(['m', a1, q]), body: [`${t.map(num).join('; ')}; `, blank(2)], answer: [num(a1 * q ** 4)] };
    },
  },
  {
    id: 'w12-sorozat-keplet', grade: 12, group: G_SEQ, title: 'Sorozat képlettel megadva',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const k = ri(rng, 1, 12);
      if (form === 0) {
        const p = (ri(rng, 1, 6) || 1) * (rng() < 0.25 ? -1 : 1);
        const c = ri(rng, -9, 9);
        return { key: textKey([form, p, c, k]), body: [a('n'), ` = ${poly([[p, 'n'], [c, '']])};   `, ...ask([a(k)])], answer: [num(p * k + c)] };
      }
      if (form === 1) {
        const c = ri(rng, -9, 9);
        return { key: textKey([form, c, k]), body: [a('n'), ` = n²${plusConst(c)};   `, ...ask([a(k)])], answer: [num(k * k + c)] };
      }
      if (form === 2) {
        const b = pick(rng, [2, 3]);
        const kk = Math.min(k, b === 2 ? 10 : 6);
        return { key: textKey([form, b, kk]), body: [a('n'), ' = ', sup(String(b), 'n'), ';   ', ...ask([a(kk)])], answer: [num(b ** kk)] };
      }
      return { key: textKey([form, k]), body: [a('n'), ' = ', sup(`(${MINUS}1)`, 'n'), ' · n;   ', ...ask([a(k)])], answer: [num((-1) ** k * k)] };
    },
  },

  // ─── Térgeometria ──────────────────────────────────────────────────────
  {
    id: 'w12-kocka', grade: 12, group: G_SOLID, title: 'Kocka',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      const e = ri(rng, 1, 12);
      const q = (s: Inline): Inline => [`Kocka, a = ${e} cm;   `, ...s, ' = ', blank(2.4)];
      if (form === 0) return { key: textKey([form, e]), body: q(['V']), answer: [`V = ${num(e ** 3)} cm³`] };
      if (form === 1) return { key: textKey([form, e]), body: q(['A']), answer: [`A = ${num(6 * e * e)} cm²`] };
      if (form === 2) return { key: textKey([form, e]), body: q(['testátló']), answer: ['testátló = ', ...surd(e, 3), ' cm'] };
      if (form === 3) return { key: textKey([form, e]), body: q(['lapátló']), answer: ['lapátló = ', ...surd(e, 2), ' cm'] };
      const m = Math.min(e, 10);
      return { key: textKey([form, m]), body: [`Kocka, V = ${num(m ** 3)} cm³;   a = `, blank(2)], answer: [`a = ${m} cm`] };
    },
  },
  {
    id: 'w12-teglatest', grade: 12, group: G_SOLID, title: 'Téglatest',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const [x, y, z] = form === 2 && rng() < 0.6
        ? pick(rng, [[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 5, 14], [2, 10, 11]])
        : [ri(rng, 1, 9), ri(rng, 2, 9), ri(rng, 2, 12)];
      const pre = `${x}, ${y}, ${z} cm-es téglatest;   `;
      if (form === 0) return { key: textKey([form, x, y, z]), body: [`${pre}V = `, blank(2.4)], answer: [`V = ${num(x * y * z)} cm³`] };
      if (form === 1) return { key: textKey([form, x, y, z]), body: [`${pre}A = `, blank(2.4)], answer: [`A = ${num(2 * (x * y + y * z + x * z))} cm²`] };
      const [k, s] = simplifySqrt(x * x + y * y + z * z);
      return { key: textKey([form, x, y, z]), body: [`${pre}testátló = `, blank(2.4)], answer: [...surd(k, s), ' cm'] };
    },
  },
  {
    id: 'w12-henger', grade: 12, group: G_SOLID, title: 'Henger', instruction: 'Add meg π-vel kifejezve!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const r = ri(rng, 1, 8);
      const m = ri(rng, 1, 12);
      const pre = `Henger, r = ${r} cm, m = ${m} cm;   `;
      if (form === 0) return { key: textKey([form, r, m]), body: [`${pre}V = `, blank(2.4)], answer: piAnswer('V', r * r * m, 1, 'cm³') };
      if (form === 1) return { key: textKey([form, r, m]), body: [`${pre}A = `, blank(2.4)], answer: piAnswer('A', 2 * r * (r + m), 1, 'cm²') };
      return { key: textKey([form, r, m]), body: [`${pre}palást = `, blank(2.4)], answer: piAnswer('P', 2 * r * m, 1, 'cm²') };
    },
  },
  {
    id: 'w12-kup', grade: 12, group: G_SOLID, title: 'Forgáskúp', instruction: 'Add meg π-vel kifejezve!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const [r, m, al] = pick(rng, CONE_TRIPLES);
      if (form === 0) return { key: textKey([form, r, m]), body: [`Kúp, r = ${r} cm, m = ${m} cm;   V = `, blank(2.4)], answer: piAnswer('V', r * r * m, 3, 'cm³') };
      if (form === 1) return { key: textKey([form, r, m]), body: [`Kúp, r = ${r} cm, m = ${m} cm;   alkotó = `, blank(2)], answer: [`${al} cm`] };
      if (form === 2) return { key: textKey([form, r, al]), body: [`Kúp, r = ${r} cm, alkotó ${al} cm;   palást = `, blank(2.4)], answer: piAnswer('P', r * al, 1, 'cm²') };
      return { key: textKey([form, r, al]), body: [`Kúp, r = ${r} cm, alkotó ${al} cm;   A = `, blank(2.4)], answer: piAnswer('A', r * (r + al), 1, 'cm²') };
    },
  },
  {
    id: 'w12-gomb', grade: 12, group: G_SOLID, title: 'Gömb', instruction: 'Add meg π-vel kifejezve!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const r = ri(rng, 1, 12);
      if (form === 0) return { key: textKey([form, r]), body: [`Gömb, r = ${r} cm;   A = `, blank(2.4)], answer: piAnswer('A', 4 * r * r, 1, 'cm²') };
      if (form === 1) return { key: textKey([form, r]), body: [`Gömb, r = ${r} cm;   V = `, blank(2.4)], answer: piAnswer('V', 4 * r ** 3, 3, 'cm³') };
      if (form === 2) return { key: textKey([form, r]), body: ['Gömb, A = ', ...piInline(4 * r * r), ' cm²;   r = ', blank(2)], answer: [`r = ${r} cm`] };
      const rr = pick(rng, [3, 6, 9]);
      return { key: textKey([form, rr]), body: ['Gömb, V = ', ...piInline(4 * rr ** 3, 3), ' cm³;   r = ', blank(2)], answer: [`r = ${rr} cm`] };
    },
  },
  {
    id: 'w12-gula-hasab', grade: 12, group: G_SOLID, title: 'Gúla, hasáb',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        for (;;) {
          const e = ri(rng, 2, 10);
          const m = ri(rng, 2, 12);
          if ((e * e * m) % 3) continue;
          return { key: textKey([form, e, m]), body: [`Négyzet alapú gúla, a = ${e} cm, m = ${m} cm;   V = `, blank(2)], answer: [`V = ${num((e * e * m) / 3)} cm³`] };
        }
      }
      if (form === 1) {
        const T = ri(rng, 3, 30);
        const m = ri(rng, 2, 12);
        return { key: textKey([form, T, m]), body: ['Hasáb, ', sub('T', 'alap'), ` = ${T} cm²,  m = ${m} cm;   V = `, blank(2)], answer: [`V = ${num(T * m)} cm³`] };
      }
      const e = ri(rng, 2, 10);
      const ma = ri(rng, 2, 12);
      return { key: textKey([form, e, ma]), body: [`Négyzet alapú gúla, a = ${e} cm, `, sub('m', 'a'), ` = ${ma} cm;   A = `, blank(2)], answer: [`A = ${num(e * e + 2 * e * ma)} cm²`] };
    },
  },
  {
    id: 'w12-hasonlo-testek', grade: 12, group: G_SOLID, title: 'Hasonló testek',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const l = ri(rng, 2, 5);
      if (form === 0) {
        const V = ri(rng, 2, 20);
        return { key: textKey([form, l, V]), body: [`λ = ${l},  `, sub('V', 1), ` = ${V} cm³;   `, sub('V', 2), ' = ', blank(2)], answer: [`${num(l ** 3 * V)} cm³`] };
      }
      if (form === 1) {
        const A = ri(rng, 2, 30);
        return { key: textKey([form, l, A]), body: [`λ = ${l},  `, sub('A', 1), ` = ${A} cm²;   `, sub('A', 2), ' = ', blank(2)], answer: [`${num(l * l * A)} cm²`] };
      }
      let p = ri(rng, 1, 5);
      let q = ri(rng, 2, 6);
      if (p === q) q += 1;
      const g = gcd(p, q);
      [p, q] = [p / g, q / g];
      return { key: textKey([form, p, q]), body: [`Térfogatok aránya ${p ** 3} : ${q ** 3};   λ = `, blank(2)], answer: ['λ = ', ...sfrac(p, q)] };
    },
  },

  // ─── Statisztika, valószínűség ─────────────────────────────────────────
  {
    id: 'w12-statisztika', grade: 12, group: G_STAT, title: 'Gyakorisági táblázat',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      for (;;) {
        const grades = shuffle(rng, [1, 2, 3, 4, 5]).slice(0, 3).sort((x, y) => y - x);
        const counts = grades.map(() => ri(rng, 1, 7));
        const N = counts.reduce((x, y) => x + y, 0);
        const sum = grades.reduce((acc, g, i) => acc + g * counts[i], 0);
        const list = grades.map((g, i) => `${GRADE_NAMES[g]}: ${counts[i]} db`).join(', ');
        if (form === 0) {
          if ((sum * 100) % N) continue;
          return { key: textKey([form, ...grades, ...counts]), body: [`${list}. Átlag: `, blank(2)], answer: [num(sum / N)] };
        }
        if (form === 1) {
          const max = Math.max(...counts);
          if (counts.filter((c) => c === max).length > 1) continue;
          return { key: textKey([form, ...grades, ...counts]), body: [`${list}. Módusz: `, blank(2)], answer: [String(grades[counts.indexOf(max)])] };
        }
        const sorted = grades.flatMap((g, i) => Array(counts[i]).fill(g)).sort((x, y) => x - y);
        const med = N % 2 ? sorted[(N - 1) / 2] : (sorted[N / 2 - 1] + sorted[N / 2]) / 2;
        return { key: textKey([form, ...grades, ...counts]), body: [`${list}. Medián: `, blank(2)], answer: [num(med)] };
      }
    },
  },
  {
    id: 'w12-valoszinuseg', grade: 12, group: G_STAT, title: 'Események valószínűsége',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const p = ri(rng, 1, 99);
        return { key: textKey([form, p]), body: [`P(A) = ${num(p / 100)};   P(nem A) = `, blank(2)], answer: [num((100 - p) / 100)] };
      }
      if (form === 1) {
        const [p1, q1] = pick(rng, [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [5, 6]]);
        const [p2, q2] = pick(rng, [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [3, 5], [1, 6]]);
        return { key: textKey([form, p1, q1, p2, q2]), body: ['A, B független, P(A) = ', frac(p1, q1), ', P(B) = ', frac(p2, q2), ';  P(A és B) = ', blank(2)], answer: sfrac(p1 * p2, q1 * q2) };
      }
      if (form === 2) {
        const [ev, n] = pick(rng, [
          ['piros', 8], ['ász', 4], ['piros ász', 1], ['alsó, felső vagy király', 12], ['nem piros', 24], ['piros vagy zöld', 16], ['hetes vagy nyolcas', 8],
        ] as const);
        return { key: textKey([form, ev]), body: [`Magyar kártya (32 lap): P(${ev}) = `, blank(2)], answer: sfrac(n, 32) };
      }
      const [ev, n] = pick(rng, [['két hatos', 1], ['legalább egy hatos', 11], ['egyik sem hatos', 25], ['két egyforma', 6], ['két különböző', 30]] as const);
      return { key: textKey([form, ev]), body: [`Két kockával:  P(${ev}) = `, blank(2)], answer: sfrac(n, 36) };
    },
  },
  {
    id: 'w12-varhato-ertek', grade: 12, group: G_STAT, title: 'Várható érték',
    gen: (rng) => {
      const form = ri(rng, 0, 1);
      if (form === 0) {
        const q = pick(rng, [2, 4, 5, 10]);
        const p = ri(rng, 1, q - 1);
        const x = ri(rng, 1, 20);
        const y = ri(rng, 0, 10);
        return {
          key: textKey([form, q, p, x, y]),
          body: [`P(X = ${x}) = `, frac(p, q), `,  P(X = ${y}) = `, frac(q - p, q), ';   E(X) = ', blank(2)],
          answer: [num((x * p + y * (q - p)) / q)],
        };
      }
      const k = pick(rng, [2, 4, 5]);
      const vals = shuffle(rng, Array.from({ length: 15 }, (_, i) => i)).slice(0, k).sort((u, v) => u - v);
      return { key: textKey([form, ...vals]), body: [`X egyforma eséllyel: ${vals.join(', ')};   E(X) = `, blank(2)], answer: [num(vals.reduce((u, v) => u + v, 0) / k)] };
    },
  },
  {
    id: 'w12-kombinatorika', grade: 12, group: G_STAT, title: 'Kombinatorika', instruction: 'Hány lehetőség van?',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const n = ri(rng, 3, 7);
        return { key: textKey([form, n]), body: [`${n} ember sorban leül egy padra: `, blank(2)], answer: [num(fact(n))] };
      }
      if (form === 1) {
        const n = ri(rng, 5, 15);
        const k = ri(rng, 2, 3);
        return { key: textKey([form, n, k]), body: [`${n} könyvből ${k}-t viszünk el: `, blank(2)], answer: [num(binom(n, k))] };
      }
      if (form === 2) {
        const n = ri(rng, 3, 16);
        return { key: textKey([form, n]), body: [`${n} csapat körmérkőzése, meccsek: `, blank(2)], answer: [num(binom(n, 2))] };
      }
      const n = ri(rng, 2, 10);
      return { key: textKey([form, n]), body: [`${n} totótipp (1, 2 vagy x) kitöltése: `, blank(2)], answer: [num(3 ** n)] };
    },
  },

  // ─── Százalék, pénzügyek ───────────────────────────────────────────────
  {
    id: 'w12-szazalek', grade: 12, group: G_MONEY, title: 'Százalékszámítás',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const p = pick(rng, [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]);
      const A = ri(rng, 2, 40) * 20;
      if (form === 0) return { key: textKey([form, p, A]), body: [`${num(A)}-${nakNek(A)} a ${p}%-a: `, blank(2)], answer: [num((A * p) / 100)] };
      if (form === 1) return { key: textKey([form, p, A]), body: [`${num((A * p) / 100)} hány %-a ${num(A)}-${nakNek(A)}? `, blank(2)], answer: [`${p}%`] };
      if (form === 2) {
        const up = rng() < 0.5;
        return { key: textKey([form, p, A, up ? 1 : 0]), body: [`${num(A)} Ft ${p}%-kal ${up ? 'nő' : 'csökken'}: `, blank(2), ' Ft'], answer: [`${num((A * (100 + (up ? p : -p))) / 100)} Ft`] };
      }
      const pp = pick(rng, [10, 20, 25, 50]);
      const orig = ri(rng, 2, 40) * 100;
      return { key: textKey([form, pp, orig]), body: [`${pp}%-os csökkentés után ${num((orig * (100 - pp)) / 100)} Ft. Eredeti ár: `, blank(2)], answer: [`${num(orig)} Ft`] };
    },
  },
  {
    id: 'w12-kamat', grade: 12, group: G_MONEY, title: 'Kamatos kamat',
    gen: (rng) => {
      if (rng() < 0.65) {
        const p = pick(rng, [5, 10, 20]);
        const n = ri(rng, 1, 3);
        const P = pick(rng, [1000, 2000, 4000, 5000, 8000, 10000, 20000, 40000, 50000, 100000]);
        const value = Math.round(P * (100 + p) ** n) / 100 ** n;
        if (!Number.isInteger(value)) return { key: textKey([p, 1, P]), body: [`${num(P)} Ft, évi ${p}% kamat, 1 év múlva: `, blank(2.4), ' Ft'], answer: [`${num((P * (100 + p)) / 100)} Ft`] };
        return { key: textKey([p, n, P]), body: [`${num(P)} Ft, évi ${p}% kamat, ${n} év múlva: `, blank(2.4), ' Ft'], answer: [`${num(value)} Ft`] };
      }
      const p = pick(rng, [5, 10, 20, 50]);
      const n = ri(rng, 2, 3);
      const growth = (((100 + p) ** n) / 100 ** (n - 1)) - 100;
      return { key: textKey(['g', p, n]), body: [`Évi ${p}% kamat, ${n} év alatt összesen: `, blank(2), '%'], answer: [`${num(growth)}%`] };
    },
  },

  // ─── Rendszerező összefoglalás ─────────────────────────────────────────
  {
    id: 'w12-egyenlet', grade: 12, group: G_REVIEW, title: 'Egyenletek', instruction: 'Oldd meg!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const x = ri(rng, -8, 12);
      if (form === 0) {
        const k = ri(rng, 2, 5);
        const b = ri(rng, -6, 6);
        const c = ri(rng, 1, k - 1) * (rng() < 0.3 ? -1 : 1);
        const d = k * (x - b) - c * x;
        const left = b === 0 ? `${k}x` : `${k}${shiftLike(b)}`;
        return { key: textKey([form, k, b, c, d]), body: [`${left} = ${poly([[c, 'x'], [d, '']])};   x = `, blank(2)], answer: [`x = ${num(x)}`] };
      }
      if (form === 1) {
        const k = ri(rng, 2, 6);
        const xx = k * ri(rng, -5, 8);
        const b = ri(rng, -9, 9);
        return { key: textKey([form, k, xx, b]), body: [frac('x', k), `${plusConst(b)} = ${num(xx / k + b)};   x = `, blank(2)], answer: [`x = ${num(xx)}`] };
      }
      if (form === 2) {
        const p = ri(rng, 2, 7);
        let q = ri(rng, 1, 6);
        if (q === p) q = p - 1;
        const r = ri(rng, -9, 9);
        const s = (p - q) * x + r;
        return { key: textKey([form, p, q, r, s]), body: [`${poly([[p, 'x'], [r, '']])} = ${poly([[q, 'x'], [s, '']])};   x = `, blank(2)], answer: [`x = ${num(x)}`] };
      }
      const k = ri(rng, 1, 15);
      return { key: textKey([form, k]), body: [`x² = ${k * k};   x = `, blank(3)], answer: [X1, ` = ${MINUS}${k},  `, X2, ` = ${k}`] };
    },
  },
  {
    id: 'w12-halmaz', grade: 12, group: G_REVIEW, title: 'Halmazok elemszáma',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const A = ri(rng, 5, 25);
      const B = ri(rng, 5, 25);
      const C = ri(rng, 1, Math.min(A, B) - 1);
      if (form === 0) return { key: textKey([form, A, B, C]), body: [`A: ${A} elem, B: ${B} elem, közös: ${C}. Az uniója: `, blank(2)], answer: [num(A + B - C)] };
      if (form === 1) return { key: textKey([form, A, B, C]), body: [`A: ${A} elem, B: ${B} elem, unió: ${A + B - C}. Közös: `, blank(2)], answer: [num(C)] };
      return { key: textKey([form, A, B, C]), body: [`A: ${A} elem, B: ${B} elem, közös: ${C}. Csak A-ban: `, blank(2)], answer: [num(A - C)] };
    },
  },
  {
    id: 'w12-fuggveny', grade: 12, group: G_REVIEW, title: 'Függvényérték, zérushely',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const t = ri(rng, -5, 6);
      if (form === 0) {
        const m = (ri(rng, 1, 6) || 1) * (rng() < 0.3 ? -1 : 1);
        const b = ri(rng, -9, 9);
        return { key: textKey([form, m, b, t]), body: [`f(x) = ${poly([[m, 'x'], [b, '']])};   f(${num(t)}) = `, blank(2)], answer: [num(m * t + b)] };
      }
      if (form === 1) {
        const c = ri(rng, -9, 9);
        const bq = ri(rng, -4, 4);
        return { key: textKey([form, bq, c, t]), body: [`f(x) = ${poly([[1, 'x²'], [bq, 'x'], [c, '']])};   f(${num(t)}) = `, blank(2)], answer: [num(t * t + bq * t + c)] };
      }
      if (form === 2) {
        const b = pick(rng, [2, 3]);
        const e = ri(rng, -3, b === 2 ? 6 : 4);
        return { key: textKey([form, b, e]), body: ['f(x) = ', sup(String(b), 'x'), `;   f(${num(e)}) = `, blank(2)], answer: sfrac(e >= 0 ? b ** e : 1, e >= 0 ? 1 : b ** -e) };
      }
      const m = (ri(rng, 1, 5) || 1) * (rng() < 0.4 ? -1 : 1);
      return { key: textKey([form, m, t]), body: [`f(x) = ${poly([[m, 'x'], [-m * t, '']])};   zérushely: x = `, blank(2)], answer: [`x = ${num(t)}`] };
    },
  },
];

/** (x − b) alak zárójellel, pl. 3(x − 2). */
function shiftLike(b: number) {
  return `(x ${b > 0 ? MINUS : '+'} ${num(Math.abs(b))})`;
}
