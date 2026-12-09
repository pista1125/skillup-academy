/**
 * 6. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * Témakörök: egész számok szorzása-osztása, oszthatóság, törtek és tizedes törtek
 * szorzása-osztása, arány és százalék, kerület-terület-térfogat, szögek és
 * szimmetria, statisztika.
 */
import type { Inline } from '@/lib/vectorPdf/types';
import type { CoordFigure, Figure, PolygonFigure, Rng, Task, TaskType } from './types';
import { BOX, MINUS, blank, frac, fracAnswer, gcd, mixed, num, par, pick, ri, shuffle } from './util';

const eq = (expr: Inline | string, answer: Inline | string | number, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [...(typeof expr === 'string' ? [expr] : expr), ' = ', blank(w)],
  answer: typeof answer === 'number' ? [num(answer)] : typeof answer === 'string' ? [answer] : answer,
});

const textKey = (parts: (string | number)[]) => parts.join('|');
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const list = (xs: number[]) => xs.map(num).join('; ');

/** Rag az „osztható …-val/-vel” szerkezethez. */
const VAL: Record<number, string> = {
  2: '-vel', 3: '-mal', 4: '-gyel', 5: '-tel', 6: '-tal', 9: '-cel', 10: '-zel', 12: '-vel', 15: '-tel', 25: '-tel', 100: '-zal',
};

/** Egyirányú pont a megadott szögben (fok), adott hosszal. */
const ray = (deg: number, r = 10): [number, number] => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];

/** Egyszerűsített, nem egész értékű tört: [számláló, nevező]. */
function redFrac(rng: Rng): [number, number] {
  for (;;) {
    const d = ri(rng, 2, 9);
    const n = ri(rng, 1, 9);
    if (n % d !== 0 && gcd(n, d) === 1) return [n, d];
  }
}

const divisors = (n: number) => {
  const out: number[] = [];
  for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d);
  return out;
};

const G_INT = 'Egész számok';
const G_DIV = 'Oszthatóság';
const G_FRAC = 'Törtek';
const G_DEC = 'Tizedes törtek';
const G_RATIO = 'Arány, százalék';
const G_GEO = 'Kerület, terület, térfogat';
const G_ANGLE = 'Szögek, szimmetria';
const G_STAT = 'Statisztika';

export const GRADE6: TaskType[] = [
  // ─── Egész számok ──────────────────────────────────────────────────────
  {
    id: 'w6-egesz-szorzas', grade: 6, group: G_INT, title: 'Egész számok szorzása',
    gen: (rng) => {
      const a = ri(rng, 2, 12) * (rng() < 0.6 ? -1 : 1);
      const b = ri(rng, 2, 9) * (a > 0 || rng() < 0.5 ? -1 : 1);
      return { key: textKey([a, b]), ...eq(`${par(a)} · ${par(b)}`, a * b) };
    },
  },
  {
    id: 'w6-egesz-osztas', grade: 6, group: G_INT, title: 'Egész számok osztása',
    gen: (rng) => {
      const q = ri(rng, 2, 12) * (rng() < 0.5 ? -1 : 1);
      const b = ri(rng, 2, 9) * (q > 0 || rng() < 0.5 ? -1 : 1);
      return { key: textKey([q * b, b]), ...eq(`${par(q * b)} : ${par(b)}`, q) };
    },
  },
  {
    id: 'w6-egesz-sorrend', grade: 6, group: G_INT, title: 'Műveletek egész számokkal',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      const a = -ri(rng, 2, 9);
      const b = ri(rng, 2, 6) * (rng() < 0.5 ? -1 : 1);
      const c = ri(rng, 2, 15) * (rng() < 0.5 ? -1 : 1);
      const forms: [string, number][] = [
        [`${par(a)} · ${par(b)} + ${par(c)}`, a * b + c],
        [`${par(a * b)} : ${par(b)} ${MINUS} ${par(c)}`, a - c],
        [`(${par(a)} + ${par(c)}) · ${par(b)}`, (a + c) * b],
        [`${par(c)} ${MINUS} ${par(a)} · ${par(b)}`, c - a * b],
        [`${par(a)} · ${par(b)} · ${par(-1)}`, -a * b],
      ];
      const [expr, answer] = forms[form];
      return { key: expr, ...eq(expr, answer) };
    },
  },
  {
    id: 'w6-egesz-hianyzo', grade: 6, group: G_INT, title: 'Hiányzó tényező, osztó', instruction: 'Melyik szám hiányzik?',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const a = ri(rng, 2, 9) * (rng() < 0.5 ? -1 : 1);
      const b = ri(rng, 2, 9) * (a > 0 || rng() < 0.5 ? -1 : 1);
      const hole = blank(2);
      const forms: [Inline, number][] = [
        [[hole, ` · ${par(b)} = ${num(a * b)}`], a],
        [[`${num(a * b)} : `, hole, ` = ${num(a)}`], b],
        [[hole, ` : ${par(b)} = ${num(a)}`], a * b],
      ];
      const [body, answer] = forms[form];
      return { key: textKey([form, a, b]), body, answer: [num(answer)] };
    },
  },

  // ─── Oszthatóság ───────────────────────────────────────────────────────
  {
    id: 'w6-oszthato', grade: 6, group: G_DIV, title: 'Oszthatósági szabályok', instruction: 'Igen vagy nem?',
    gen: (rng) => {
      const k = pick(rng, [2, 3, 4, 5, 6, 9, 10, 25, 100]);
      let n = ri(rng, 120, 9999);
      if (rng() < 0.5) n -= n % k;
      else if (n % k === 0) n += 1;
      return {
        key: textKey([n, k]),
        body: [`${num(n)} osztható ${k}${VAL[k]}? `, blank(2)],
        answer: [n % k === 0 ? 'igen' : 'nem'],
      };
    },
  },
  {
    id: 'w6-szamjegy', grade: 6, group: G_DIV, title: 'Hiányzó számjegy', instruction: 'A legkisebb jó számjegyet írd be!',
    gen: (rng) => {
      const k = pick(rng, [3, 9]);
      const digits = [ri(rng, 1, 9), ri(rng, 0, 9), ri(rng, 0, 9), ri(rng, 0, 9)];
      const pos = ri(rng, 1, 3);
      const rest = digits.reduce((s, d, i) => (i === pos ? s : s + d), 0);
      const answer = (k - (rest % k)) % k;
      const left = digits.slice(0, pos).join('');
      const right = digits.slice(pos + 1).join('');
      return {
        key: textKey([left, pos, right, k]),
        body: [left, BOX, `${right} osztható ${k}${VAL[k]}`],
        answer: [num(answer)],
      };
    },
  },
  {
    id: 'w6-maradek', grade: 6, group: G_DIV, title: 'Maradékos osztás',
    gen: (rng) => {
      const b = ri(rng, 3, 9);
      const a = b * ri(rng, 3, 15) + ri(rng, 1, b - 1);
      return { key: textKey([a, b]), body: [`${a} : ${b} maradéka: `, blank(2)], answer: [num(a % b)] };
    },
  },
  {
    id: 'w6-osztok', grade: 6, group: G_DIV, title: 'Egy szám osztói', instruction: 'Sorold fel mindet!',
    gen: (rng) => {
      const n = pick(rng, [6, 8, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 39, 40, 42, 44, 45, 48, 49, 50, 54, 56, 60]);
      return { key: textKey([n]), body: [`${n} osztói: `, blank(7)], answer: [list(divisors(n))] };
    },
  },
  {
    id: 'w6-tobbszoros', grade: 6, group: G_DIV, title: 'Többszörösök', instruction: 'Sorold fel mindet!',
    gen: (rng) => {
      const k = ri(rng, 3, 12);
      const lo = ri(rng, 2, 9) * 10;
      const hi = lo + pick(rng, [20, 30]);
      const xs: number[] = [];
      for (let x = lo + 1; x < hi; x++) if (x % k === 0) xs.push(x);
      return { key: textKey([k, lo, hi]), body: [`${k} többszörösei ${lo} és ${hi} között: `, blank(5)], answer: [list(xs)] };
    },
  },
  {
    id: 'w6-lnko', grade: 6, group: G_DIV, title: 'Legnagyobb közös osztó', instruction: '(a; b) = legnagyobb közös osztó',
    gen: (rng) => {
      const g = ri(rng, 2, 12);
      const p = ri(rng, 1, 7);
      let q = ri(rng, 2, 9);
      while (q === p || gcd(p, q) !== 1) q = ri(rng, 2, 9);
      const [a, b] = rng() < 0.5 ? [g * p, g * q] : [g * q, g * p];
      return { key: textKey([a, b]), ...eq(`(${a}; ${b})`, g) };
    },
  },
  {
    id: 'w6-lkkt', grade: 6, group: G_DIV, title: 'Legkisebb közös többszörös', instruction: '[a; b] = legkisebb közös többszörös',
    gen: (rng) => {
      let a = ri(rng, 2, 18);
      let b = ri(rng, 2, 18);
      while (a === b || lcm(a, b) > 150) [a, b] = [ri(rng, 2, 18), ri(rng, 2, 18)];
      return { key: textKey([a, b]), ...eq(`[${a}; ${b}]`, lcm(a, b)) };
    },
  },

  // ─── Törtek ────────────────────────────────────────────────────────────
  {
    id: 'w6-tort-szorzas', grade: 6, group: G_FRAC, title: 'Törtek szorzása', instruction: 'Egyszerűsíts, ha lehet!',
    gen: (rng) => {
      const [[a, b], [c, d]] = [redFrac(rng), redFrac(rng)];
      return { key: textKey([a, b, c, d]), ...eq([frac(a, b), ' · ', frac(c, d)], fracAnswer(a * c, b * d), 2.2) };
    },
  },
  {
    id: 'w6-tort-osztas', grade: 6, group: G_FRAC, title: 'Osztás törttel', instruction: 'Szorozz a reciprokkal!',
    gen: (rng) => {
      const [[a, b], [c, d]] = [redFrac(rng), redFrac(rng)];
      return { key: textKey([a, b, c, d]), ...eq([frac(a, b), ' : ', frac(c, d)], fracAnswer(a * d, b * c), 2.2) };
    },
  },
  {
    id: 'w6-tort-egesz', grade: 6, group: G_FRAC, title: 'Egész szám és tört osztása',
    gen: (rng) => {
      const b = ri(rng, 2, 9);
      let a = ri(rng, 1, b + 2);
      while (a === b || gcd(a, b) !== 1) a = ri(rng, 1, b + 2);
      const n = ri(rng, 2, 9);
      if (rng() < 0.55) return { key: textKey(['n', n, a, b]), ...eq([`${n} : `, frac(a, b)], fracAnswer(n * b, a), 2.2) };
      return { key: textKey(['t', a, b, n]), ...eq([frac(a, b), ` : ${n}`], fracAnswer(a, b * n), 2.2) };
    },
  },
  {
    id: 'w6-reciprok', grade: 6, group: G_FRAC, title: 'Reciprok',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const n = ri(rng, 2, 15);
        return { key: textKey([form, n]), body: [`${n} reciproka: `, blank(2)], answer: [frac(1, n)] };
      }
      const d = ri(rng, 2, 9);
      let n = ri(rng, 1, d - 1);
      while (gcd(n, d) !== 1) n = ri(rng, 1, d - 1);
      if (form === 1) return { key: textKey([form, n, d]), body: [frac(n, d), ' reciproka: ', blank(2)], answer: fracAnswer(d, n) };
      const w = ri(rng, 1, 4);
      return { key: textKey([form, w, n, d]), body: [...mixed(w, n, d), ' reciproka: ', blank(2)], answer: [frac(d, w * d + n)] };
    },
  },
  {
    id: 'w6-tortresz-vissza', grade: 6, group: G_FRAC, title: 'Az egész kiszámítása törtrészből',
    gen: (rng) => {
      const q = ri(rng, 2, 9);
      let p = ri(rng, 1, q - 1);
      while (gcd(p, q) !== 1) p = ri(rng, 1, q - 1);
      const k = ri(rng, 2, 12);
      return { key: textKey([p, q, k]), body: ['A szám ', frac(p, q), ` része ${p * k}, a szám: `, blank(2)], answer: [num(q * k)] };
    },
  },

  // ─── Tizedes törtek ────────────────────────────────────────────────────
  {
    id: 'w6-tizedes-szorzas', grade: 6, group: G_DEC, title: 'Tizedes törtek szorzása',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const a = ri(rng, 2, 9) / 10;
        const b = ri(rng, 2, 9) / 10;
        return { key: textKey([form, a, b]), ...eq(`${num(a)} · ${num(b)}`, a * b) };
      }
      if (form === 1) {
        const a = ri(rng, 11, 99) / 10;
        const b = ri(rng, 2, 9);
        return { key: textKey([form, a, b]), ...eq(`${num(a)} · ${b}`, a * b) };
      }
      const a = ri(rng, 11, 49) / 10;
      const b = pick(rng, [0.2, 0.5, 0.3, 0.4, 0.05, 1.5]);
      return { key: textKey([form, a, b]), ...eq(`${num(a)} · ${num(b)}`, a * b, 2.6) };
    },
  },
  {
    id: 'w6-tizedes-osztas', grade: 6, group: G_DEC, title: 'Tizedes törtek osztása',
    gen: (rng) => {
      const b = pick(rng, [2, 4, 5, 0.2, 0.4, 0.5, 0.6, 0.8, 1.2, 0.25, 0.05, 0.3]);
      const q = rng() < 0.6 ? ri(rng, 2, 12) : ri(rng, 11, 49) / 10;
      const a = Math.round(q * b * 1e6) / 1e6;
      return { key: textKey([a, b]), ...eq(`${num(a)} : ${num(b)}`, q) };
    },
  },
  {
    id: 'w6-tort-tizedes', grade: 6, group: G_DEC, title: 'Tört tizedes tört alakban', instruction: 'Írd fel tizedes törtként!',
    gen: (rng) => {
      const d = pick(rng, [2, 4, 5, 8, 20, 25, 50]);
      let n = ri(rng, 1, d + 4);
      while (n % d === 0 || gcd(n, d) !== 1) n += 1;
      return { key: textKey([n, d]), ...eq([frac(n, d)], n / d, 2.6) };
    },
  },

  // ─── Arány, százalék ───────────────────────────────────────────────────
  {
    id: 'w6-arany', grade: 6, group: G_RATIO, title: 'Arány egyszerűsítése', instruction: 'Írd fel a legegyszerűbb alakban!',
    gen: (rng) => {
      const a = ri(rng, 1, 9);
      let b = ri(rng, 2, 9);
      while (b === a || gcd(a, b) !== 1) b = ri(rng, 2, 9);
      const k = ri(rng, 2, 9);
      return { key: textKey([a, b, k]), body: [`${a * k} : ${b * k} = `, blank(1.6), ' : ', blank(1.6)], answer: [`${a} : ${b}`] };
    },
  },
  {
    id: 'w6-aranyos-osztas', grade: 6, group: G_RATIO, title: 'Arányos osztás',
    gen: (rng) => {
      const p = ri(rng, 1, 5);
      let q = ri(rng, 2, 7);
      while (q === p || gcd(p, q) !== 1) q = ri(rng, 2, 7);
      const k = ri(rng, 2, 12);
      const total = (p + q) * k;
      return { key: textKey([p, q, k]), body: [`${total} felosztva ${p} : ${q} arányban: `, blank(3)], answer: [`${p * k} és ${q * k}`] };
    },
  },
  {
    id: 'w6-egyenes-aranyossag', grade: 6, group: G_RATIO, title: 'Egyenes arányosság',
    gen: (rng) => {
      const [name, lo, hi, step] = pick(rng, [
        ['kg alma', 2, 9, 40], ['füzet', 2, 6, 50], ['kifli', 1, 2, 10], ['kg liszt', 3, 8, 30], ['l tej', 3, 7, 40], ['ceruza', 1, 4, 50],
      ] as const);
      const unit = ri(rng, lo, hi) * step;
      const a = ri(rng, 2, 6);
      let b = ri(rng, 2, 9);
      if (b === a) b += 1;
      return {
        key: textKey([name, unit, a, b]),
        body: [`${a} ${name}: ${num(a * unit)} Ft;  ${b} ${name}: `, blank(2.4), ' Ft'],
        answer: [`${num(b * unit)} Ft`],
      };
    },
  },
  {
    id: 'w6-szazalek', grade: 6, group: G_RATIO, title: 'Egy szám százaléka',
    gen: (rng) => {
      const p = pick(rng, [1, 5, 10, 20, 25, 50, 75, 30, 40, 60]);
      const step = 100 / gcd(p, 100);
      const n = step * ri(rng, 1, Math.max(2, Math.floor(800 / step)));
      return { key: textKey([p, n]), body: [`${num(n)} ${p}%-a = `, blank(2.2)], answer: [num((n * p) / 100)] };
    },
  },
  {
    id: 'w6-szazalek-tort', grade: 6, group: G_RATIO, title: 'Százalék és tört', instruction: 'Írd át a másik alakba!',
    gen: (rng) => {
      const p = pick(rng, [5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 15, 35, 45, 4, 2, 12]);
      const g = gcd(p, 100);
      if (rng() < 0.5) return { key: textKey(['p', p]), ...eq(`${p}%`, [frac(p / g, 100 / g)], 2.2) };
      return { key: textKey(['t', p]), body: [frac(p / g, 100 / g), ' = ', blank(2), '%'], answer: [`${p}%`] };
    },
  },

  // ─── Kerület, terület, térfogat ────────────────────────────────────────
  {
    id: 'w6-teglalap', grade: 6, group: G_GEO, title: 'Téglalap kerülete, területe',
    gen: (rng) => {
      const b = ri(rng, 2, 6) + (rng() < 0.5 ? 0.5 : 0);
      const a = b + ri(rng, 1, 5);
      const u = pick(rng, ['cm', 'm', 'dm']);
      const figure: Figure = { kind: 'rect', a, b, la: [`${num(a)} ${u}`], lb: [`${num(b)} ${u}`] };
      return {
        key: textKey([a, b, u]), figure,
        body: ['K = ', blank(2.2), ` ${u},   T = `, blank(2.2), ` ${u}²`],
        answer: [`K = ${num(2 * (a + b))} ${u},   T = ${num(a * b)} ${u}²`],
      };
    },
  },
  {
    id: 'w6-negyzet-vissza', grade: 6, group: G_GEO, title: 'Négyzet oldala, kerülete, területe',
    gen: (rng) => {
      const a = ri(rng, 2, 15);
      const u = pick(rng, ['cm', 'm', 'dm']);
      if (rng() < 0.5) return { key: textKey(['t', a, u]), body: [`Négyzet: T = ${a * a} ${u}²,  K = `, blank(2.2), ` ${u}`], answer: [`K = ${4 * a} ${u}`] };
      return { key: textKey(['k', a, u]), body: [`Négyzet: K = ${4 * a} ${u},  T = `, blank(2.2), ` ${u}²`], answer: [`T = ${a * a} ${u}²`] };
    },
  },
  {
    id: 'w6-teglatest-terfogat', grade: 6, group: G_GEO, title: 'Téglatest, kocka térfogata',
    gen: (rng) => {
      if (rng() < 0.3) {
        const a = ri(rng, 2, 10);
        return { key: textKey(['k', a]), body: [`Kocka, a = ${a} cm:  V = `, blank(2.4), ' cm³'], answer: [`V = ${a ** 3} cm³`] };
      }
      const [a, b, c] = [ri(rng, 2, 9), ri(rng, 2, 6), ri(rng, 2, 10)];
      return { key: textKey([a, b, c]), body: [`a = ${a}, b = ${b}, c = ${c} cm:  V = `, blank(2.4), ' cm³'], answer: [`V = ${a * b * c} cm³`] };
    },
  },
  {
    id: 'w6-teglatest-felszin', grade: 6, group: G_GEO, title: 'Téglatest, kocka felszíne',
    gen: (rng) => {
      if (rng() < 0.3) {
        const a = ri(rng, 2, 10);
        return { key: textKey(['k', a]), body: [`Kocka, a = ${a} cm:  A = `, blank(2.4), ' cm²'], answer: [`A = ${6 * a * a} cm²`] };
      }
      const [a, b, c] = [ri(rng, 2, 8), ri(rng, 1, 5), ri(rng, 2, 6)];
      return { key: textKey([a, b, c]), body: [`a = ${a}, b = ${b}, c = ${c} cm:  A = `, blank(2.4), ' cm²'], answer: [`A = ${2 * (a * b + b * c + a * c)} cm²`] };
    },
  },
  {
    id: 'w6-urmertek', grade: 6, group: G_GEO, title: 'Térfogat és űrtartalom', instruction: 'Váltsd át!',
    gen: (rng) => {
      const [big, small, factor] = pick(rng, [
        ['m³', 'dm³', 1000], ['dm³', 'cm³', 1000], ['dm³', 'l', 1], ['cm³', 'ml', 1], ['l', 'cm³', 1000], ['m³', 'l', 1000], ['hl', 'dm³', 100], ['l', 'dl', 10],
      ] as const);
      const x = pick(rng, [2, 3, 5, 8, 12, 0.5, 1.5, 2.5, 0.2, 0.25, 0.75, 4.5]);
      const toSmall = rng() < 0.6;
      const [from, fromU, to, toU] = toSmall ? [x, big, x * factor, small] : [x * factor, small, x, big];
      return { key: textKey([from, fromU, toU]), body: [`${num(from)} ${fromU} = `, blank(3), ` ${toU}`], answer: [`${num(to)} ${toU}`] };
    },
  },

  // ─── Szögek, szimmetria ────────────────────────────────────────────────
  {
    id: 'w6-szogfajta', grade: 6, group: G_ANGLE, title: 'Szögfajták', instruction: 'Milyen szög?',
    gen: (rng) => {
      const kind = (x: number) => (x < 90 ? 'hegyesszög' : x === 90 ? 'derékszög' : x < 180 ? 'tompaszög' : x === 180 ? 'egyenesszög' : x < 360 ? 'homorúszög' : 'teljesszög');
      if (rng() < 0.25) {
        const x = pick(rng, [180, 360, 195, 210, 240, 270, 300, 330, 185, 355]);
        return { key: textKey(['t', x]), body: [`${x}°: `, blank(4)], answer: [kind(x)] };
      }
      const x = pick(rng, [25, 35, 40, 50, 60, 70, 80, 90, 90, 100, 110, 120, 130, 140, 150, 160, 170]);
      const rot = pick(rng, [0, 10, 20, 30]);
      const figure: PolygonFigure = {
        kind: 'polygon', open: true, pts: [ray(rot + x), [0, 0], ray(rot)],
        angles: [x === 90 ? { i: 1, right: true } : { i: 1, text: [`${x}°`] }], h: 18,
      };
      return { key: textKey(['f', x, rot]), figure, body: [blank(4)], answer: [kind(x)] };
    },
  },
  {
    id: 'w6-mellekszog', grade: 6, group: G_ANGLE, title: 'Mellékszögek', instruction: 'Mekkora a β szög?',
    gen: (rng) => {
      let a = ri(rng, 4, 32) * 5;
      if (a === 90) a = 95;
      // Egyenes és egy belőle induló félegyenes: a vonal oda-vissza bejárva két szöget ad.
      const figure: PolygonFigure = {
        kind: 'polygon', open: true, pts: [[10, 0], [0, 0], ray(a), [0, 0], [-10, 0]],
        angles: [{ i: 1, text: [`${a}°`] }, { i: 3, text: ['β'] }], h: 18,
      };
      return { key: textKey([a]), figure, body: ['β = ', blank(2), '°'], answer: [`β = ${180 - a}°`] };
    },
  },
  {
    id: 'w6-csucsszog', grade: 6, group: G_ANGLE, title: 'Csúcsszögek, mellékszögek', instruction: 'Mekkora a β és a γ?',
    gen: (rng) => {
      let a = ri(rng, 5, 31) * 5;
      if (a === 90) a = 85;
      const rot = pick(rng, [0, 10, 20, 160, 170]);
      const A = ray(rot);
      const B = ray(rot + a);
      const neg = (p: [number, number]): [number, number] => [-p[0], -p[1]];
      // Két metsző egyenes: A–O–B–O–(−A)–O–(−B); az 1. csúcs α, a 3. mellékszög, az 5. csúcsszög.
      const figure: PolygonFigure = {
        kind: 'polygon', open: true, pts: [A, [0, 0], B, [0, 0], neg(A), [0, 0], neg(B)],
        angles: [{ i: 1, text: [`${a}°`] }, { i: 3, text: ['γ'] }, { i: 5, text: ['β'] }], h: 20,
      };
      return {
        key: textKey([a, rot]), figure,
        body: ['β = ', blank(2), '°,   γ = ', blank(2), '°'],
        answer: [`β = ${a}°,   γ = ${180 - a}°`],
      };
    },
  },
  {
    id: 'w6-potszog', grade: 6, group: G_ANGLE, title: 'Pótszög, kiegészítő szög',
    gen: (rng) => {
      const comp = rng() < 0.5;
      const x = comp ? ri(rng, 3, 87) : ri(rng, 5, 175);
      return {
        key: textKey([comp ? 'p' : 'k', x]),
        body: [`A ${x}° ${comp ? 'pótszöge' : 'kiegészítő szöge'}: `, blank(2), '°'],
        answer: [`${comp ? 90 - x : 180 - x}°`],
      };
    },
  },
  {
    id: 'w6-szimmetriatengely', grade: 6, group: G_ANGLE, title: 'Szimmetriatengelyek száma', instruction: 'Hány szimmetriatengelye van?',
    gen: (rng) => {
      const [shape, n] = pick(rng, [
        ['téglalap', '2'], ['négyzet', '4'], ['szabályos háromszög', '3'], ['egyenlő szárú háromszög', '1'], ['rombusz', '2'],
        ['kör', 'végtelen sok'], ['szabályos hatszög', '6'], ['deltoid', '1'], ['paralelogramma', '0'], ['egyenlő szárú trapéz', '1'],
        ['szabályos ötszög', '5'], ['szabályos nyolcszög', '8'], ['általános háromszög', '0'], ['szakasz', '2'],
      ] as const);
      return { key: shape, body: [`${shape[0].toUpperCase()}${shape.slice(1)}: `, blank(2.4)], answer: [n] };
    },
  },
  {
    id: 'w6-tukrozes', grade: 6, group: G_ANGLE, title: 'Tükrözés tengelyre', instruction: 'Tükrözd az A pontot!',
    gen: (rng) => {
      const x = ri(rng, 1, 5) * (rng() < 0.5 ? -1 : 1);
      const y = ri(rng, 1, 4) * (rng() < 0.5 ? -1 : 1);
      const axisX = rng() < 0.5;
      const [x2, y2] = axisX ? [x, -y] : [-x, y];
      const base: CoordFigure = { kind: 'coords', x: [-5, 5], y: [-4, 4], points: [{ x, y, name: 'A' }] };
      return {
        key: textKey([x, y, axisX ? 'x' : 'y']), figure: base,
        answerFigure: { ...base, points: [{ x, y, name: 'A' }, { x: x2, y: y2, name: "A'" }] },
        body: [`${axisX ? 'x' : 'y'} tengelyre:  A'(`, blank(1.6), '; ', blank(1.6), ')'],
        answer: [`A'(${num(x2)}; ${num(y2)})`],
      };
    },
  },

  // ─── Statisztika ───────────────────────────────────────────────────────
  {
    id: 'w6-atlag', grade: 6, group: G_STAT, title: 'Átlag',
    gen: (rng) => {
      const n = ri(rng, 3, 5);
      const xs = Array.from({ length: n - 1 }, () => ri(rng, 1, 20));
      const sum = xs.reduce((a, b) => a + b, 0);
      const mean = Math.max(Math.ceil((sum + 1) / n), ri(rng, 3, 15));
      const last = mean * n - sum;
      const all = shuffle(rng, [...xs, last]);
      return { key: textKey(all), body: [`${list(all)}  átlaga: `, blank(2)], answer: [num(mean)] };
    },
  },
  {
    id: 'w6-modusz', grade: 6, group: G_STAT, title: 'Módusz', instruction: 'Melyik a leggyakoribb?',
    gen: (rng) => {
      const mode = ri(rng, 1, 9);
      const others = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== mode)).slice(0, 3);
      const xs = shuffle(rng, [mode, mode, mode, others[0], others[0], others[1], others[2]]);
      return { key: textKey(xs), body: [`${list(xs)}  módusza: `, blank(2)], answer: [num(mode)] };
    },
  },
  {
    id: 'w6-atlag-hianyzo', grade: 6, group: G_STAT, title: 'Hiányzó adat az átlaghoz', instruction: 'Melyik szám hiányzik?',
    gen: (rng) => {
      const m = ri(rng, 4, 15);
      const a = ri(rng, 1, 2 * m - 1);
      let b = ri(rng, 1, 2 * m - 1);
      if (3 * m - a - b <= 0) b = 1;
      return { key: textKey([a, b, m]), body: [`${a}; ${b}; `, blank(2), `  átlaga ${m}`], answer: [num(3 * m - a - b)] };
    },
  },
];
