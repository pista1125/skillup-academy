/**
 * 3. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * Számkör: 1000. A tankönyv jelölését követjük: szorzás `·`, osztás `:`, a törtrészeket
 * szóval írjuk („3 negyede”), a terület kis négyzetekkel mérve (cm² még nincs).
 * Római számok 100-ig (I, V, X, L, C), negatív számok csak hőmérőn/számegyenesen.
 */
import type { Inline } from '@/lib/vectorPdf/types';
import type { Figure, NumberLineFigure, PolygonFigure, Rng, Task, TaskType } from './types';
import { BOX, MINUS, blank, nakNek, num, pick, ri, shuffle } from './util';

const eq = (expr: string, answer: number | string, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [expr, ' = ', blank(w)],
  answer: [typeof answer === 'number' ? num(answer) : answer],
});

const textKey = (parts: (string | number)[]) => parts.join('|');

/** Reláció két kifejezés között: a megoldás a teljes kitöltött alak. */
export function relation(left: string, lv: number, right: string, rv: number): Task {
  const sign = lv < rv ? '<' : lv > rv ? '>' : '=';
  return { key: textKey([left, right]), body: [`${left} `, BOX, ` ${right}`], answer: [`${left} ${sign} ${right}`] };
}

/** Római szám (1–399) a ma szokásos kivonásos írásmóddal. */
export function toRoman(n: number): string {
  const table: [number, string][] = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  let rest = n;
  for (const [v, s] of table) {
    while (rest >= v) {
      out += s;
      rest -= v;
    }
  }
  return out;
}

/** Átváltás: [nagyobb egység, kisebb egység, váltószám]. */
export type Unit = [string, string, number];

/** Egyszerű vagy összetett átváltás egész számokkal, a megadott határon belül. */
export function conversion(rng: Rng, table: Unit[], limit: number): Task {
  const [big, small, factor] = pick(rng, table);
  const maxX = Math.max(1, Math.min(9, Math.floor(limit / factor)));
  const form = ri(rng, 0, 2);
  if (form === 2 && factor > 2) {
    // összetett: 2 m 35 cm = ___ cm
    const p = ri(rng, 1, Math.max(1, Math.min(maxX, 5)));
    let q = ri(rng, 1, factor - 1);
    if (factor === 100 && rng() < 0.6) q = ri(rng, 1, 9) * 10 + pick(rng, [0, 5]);
    if (q <= 0 || q >= factor) q = 1;
    return {
      key: textKey(['c', p, big, q, small]),
      body: [`${p} ${big} ${q} ${small} = `, blank(2.4), ` ${small}`],
      answer: [`${num(p * factor + q)} ${small}`],
    };
  }
  const x = ri(rng, 1, maxX);
  if (form === 0) {
    return { key: textKey(['d', x, big, small]), body: [`${x} ${big} = `, blank(2.4), ` ${small}`], answer: [`${num(x * factor)} ${small}`] };
  }
  return { key: textKey(['u', x, big, small]), body: [`${num(x * factor)} ${small} = `, blank(2.2), ` ${big}`], answer: [`${x} ${big}`] };
}

/** Egész számok egyesével: 12 köz, a 0 és az 1 felirattal, A negatív, B pozitív. */
function negativeLine(rng: Rng) {
  const zero = ri(rng, 3, 9);
  const ia = ri(rng, 0, zero - 1);
  const ib = ri(rng, zero + 2, 12);
  const base: NumberLineFigure = {
    kind: 'numberline', n: 12,
    labels: [{ i: zero, text: ['0'] }, { i: zero + 1, text: ['1'] }],
    points: [],
  };
  const [first, second] = rng() < 0.5 ? [ia, ib] : [ib, ia];
  const marked: Figure = { ...base, points: [{ i: first, name: 'A' }, { i: second, name: 'B' }] };
  return { base, marked, a: first - zero, b: second - zero, key: textKey([zero, first, second]) };
}

/** A tört nevének főnévi és birtokos alakja (szóval írt törtrészekhez). */
const PART: Record<number, [string, string]> = {
  2: ['fél', 'fele'], 3: ['harmad', 'harmada'], 4: ['negyed', 'negyede'], 5: ['ötöd', 'ötöde'],
  6: ['hatod', 'hatoda'], 8: ['nyolcad', 'nyolcada'], 10: ['tized', 'tizede'],
};

/** Törtrész mértékegységgel: [kifejezés, eredmény]. */
const PART_UNITS: [string, string][] = [
  ['fél óra', '30 perc'], ['negyed óra', '15 perc'], ['háromnegyed óra', '45 perc'], ['harmad óra', '20 perc'],
  ['fél perc', '30 másodperc'], ['negyed perc', '15 másodperc'], ['fél nap', '12 óra'], ['negyed nap', '6 óra'],
  ['fél kg', '50 dkg'], ['negyed kg', '25 dkg'], ['3 negyed kg', '75 dkg'], ['tized kg', '10 dkg'], ['ötöd kg', '20 dkg'],
  ['fél m', '50 cm'], ['negyed m', '25 cm'], ['3 negyed m', '75 cm'], ['ötöd m', '20 cm'], ['2 ötöd m', '40 cm'],
  ['tized m', '10 cm'], ['3 tized m', '30 cm'], ['fél dm', '5 cm'], ['fél cm', '5 mm'],
  ['fél l', '5 dl'], ['tized l', '1 dl'], ['fél l', '50 cl'], ['negyed l', '25 cl'], ['3 negyed l', '75 cl'], ['fél dl', '5 cl'],
];

const POLY_NAMES: Record<number, string> = { 3: 'háromszög', 4: 'négyszög', 5: 'ötszög', 6: 'hatszög', 7: 'hétszög', 8: 'nyolcszög' };

const G_NUM = 'Számok 1000-ig';
const G_ADD = 'Összeadás, kivonás';
const G_MUL = 'Szorzás, osztás';
const G_ROM = 'Római számok';
const G_NEG = 'Negatív számok';
const G_FRAC = 'Törtrészek';
const G_MEAS = 'Mérések';
const G_GEO = 'Kerület, terület, síkidomok';
const G_SORT = 'Válogatások, lehetőségek';

export const GRADE3: TaskType[] = [
  // ─── Számok 1000-ig ────────────────────────────────────────────────────
  {
    id: 'w3-helyiertek', grade: 3, group: G_NUM, title: 'Százasok, tízesek, egyesek', instruction: 'Pótold a hiányzó számot!',
    gen: (rng) => {
      const s = ri(rng, 1, 9);
      const t = ri(rng, 0, 9);
      const e = ri(rng, 0, 9);
      const n = 100 * s + 10 * t + e;
      const form = ri(rng, 0, 2);
      if (form === 0) return { key: textKey([form, n]), ...eq(`${s} százas ${t} tízes ${e} egyes`, n) };
      if (form === 1) {
        const t2 = t || 1;
        const e2 = e || 1;
        const parts = shuffle(rng, [`${s} százas`, `${t2} tízes`, `${e2} egyes`]);
        return { key: textKey([form, ...parts]), ...eq(parts.join(' + '), 100 * s + 10 * t2 + e2) };
      }
      const t2 = t || 3;
      const e2 = e || 4;
      const m = 100 * s + 10 * t2 + e2;
      const values = [100 * s, 10 * t2, e2];
      const hole = ri(rng, 0, 2);
      const body: Inline = [`${m} = `];
      values.forEach((v, i) => {
        if (i) body.push(' + ');
        body.push(i === hole ? blank(2) : String(v));
      });
      return { key: textKey([form, m, hole]), body, answer: [num(values[hole])] };
    },
  },
  {
    id: 'w3-szomszed', grade: 3, group: G_NUM, title: 'Számszomszédok',
    gen: (rng) => {
      const [name, unit] = pick(rng, [['Egyes', 1], ['Tízes', 10], ['Tízes', 10], ['Százas', 100]] as const);
      let n = ri(rng, 101, 989);
      if (n % unit === 0) n += 1;
      const lo = unit === 1 ? n - 1 : Math.floor(n / unit) * unit;
      const hi = unit === 1 ? n + 1 : lo + unit;
      return {
        key: textKey([unit, n]),
        body: [`${name} szomszédok: `, blank(2), ` < ${n} < `, blank(2)],
        answer: [`${num(lo)} < ${n} < ${num(hi)}`],
      };
    },
  },
  {
    id: 'w3-kerekites', grade: 3, group: G_NUM, title: 'Kerekítés',
    gen: (rng) => {
      const [place, unit] = pick(rng, [['tízesre', 10], ['tízesre', 10], ['százasra', 100]] as const);
      let n = ri(rng, unit === 10 ? 11 : 101, 999);
      if (n % unit === 0) n += ri(rng, 1, unit - 1);
      if (n > 999) n -= unit;
      const rounded = Math.round(n / unit) * unit;
      return { key: textKey([n, unit]), body: [`${n} ≈ `, blank(2.4), ` (${place})`], answer: [num(rounded)] };
    },
  },
  {
    id: 'w3-relacio', grade: 3, group: G_NUM, title: 'Összehasonlítás', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      if (rng() < 0.5) {
        const digits = shuffle(rng, [ri(rng, 1, 3), ri(rng, 4, 6), ri(rng, 7, 9)]);
        const a = 100 * digits[0] + 10 * digits[1] + digits[2];
        const [x, y, z] = rng() < 0.5 ? [digits[0], digits[2], digits[1]] : [digits[1], digits[0], digits[2]];
        const b = 100 * x + 10 * y + z;
        return relation(String(a), a, String(b), b);
      }
      const a = ri(rng, 1, 8) * 100;
      const b = ri(rng, 11, 99);
      const c = a + b + pick(rng, [-10, -1, 0, 0, 1, 10, 100, -100]);
      return relation(`${a} + ${b}`, a + b, String(c), c);
    },
  },
  {
    id: 'w3-szamegyenes', grade: 3, group: G_NUM, title: 'Számegyenes', instruction: 'Melyik számot jelöli a betű?',
    gen: (rng) => {
      const step = pick(rng, [100, 10, 10, 20, 50, 5]);
      const span = step * 10;
      const start = step === 100 ? 0 : ri(rng, 0, Math.floor((1000 - span) / span)) * span;
      const ia = ri(rng, 1, 9);
      let ib = ri(rng, 1, 9);
      if (ia === ib) ib = ib === 9 ? 1 : ib + 1;
      const figure: Figure = {
        kind: 'numberline', n: 10, major: 5,
        labels: [{ i: 0, text: [num(start)] }, { i: 10, text: [num(start + span)] }],
        points: [{ i: ia, name: 'A' }, { i: ib, name: 'B' }],
      };
      return {
        key: textKey([step, start, ia, ib]), figure,
        body: ['A = ', blank(2.2), '      B = ', blank(2.2)],
        answer: [`A = ${num(start + ia * step)},   B = ${num(start + ib * step)}`],
      };
    },
  },
  {
    id: 'w3-sorozat', grade: 3, group: G_NUM, title: 'Számsorozat', instruction: 'Folytasd a sort!',
    gen: (rng) => {
      const d = pick(rng, [5, 9, 10, 11, 15, 20, 25, 50, 100, 101]);
      const up = rng() < 0.6;
      const span = 5 * d;
      const start = up ? ri(rng, 0, 999 - span) : ri(rng, span, 999);
      const terms = Array.from({ length: 6 }, (_, i) => start + (up ? i : -i) * d);
      return {
        key: textKey([start, d, up ? 1 : 0]),
        body: [terms.slice(0, 4).join(', '), ', ', blank(2), ', ', blank(2)],
        answer: [terms.join(', ')],
      };
    },
  },

  // ─── Összeadás, kivonás ────────────────────────────────────────────────
  {
    id: 'w3-kerek-osszeadas', grade: 3, group: G_ADD, title: 'Kerek számok összeadása, kivonása',
    gen: (rng) => {
      const unit = pick(rng, [10, 10, 100]);
      const a = ri(rng, unit === 10 ? 11 : 1, unit === 10 ? 89 : 9) * unit;
      if (rng() < 0.5) {
        const b = ri(rng, 1, Math.floor((1000 - a) / unit)) * unit;
        return { key: textKey(['+', a, b]), ...eq(`${a} + ${b}`, a + b) };
      }
      const b = ri(rng, 1, a / unit) * unit;
      return { key: textKey(['-', a, b]), ...eq(`${a} ${MINUS} ${b}`, a - b) };
    },
  },
  {
    id: 'w3-fejben', grade: 3, group: G_ADD, title: 'Összeadás, kivonás fejben',
    gen: (rng) => {
      const b = rng() < 0.35 ? ri(rng, 2, 9) : ri(rng, 11, 99);
      if (rng() < 0.5) {
        const a = ri(rng, 100, 999 - b);
        return { key: textKey(['+', a, b]), ...eq(`${a} + ${b}`, a + b) };
      }
      const a = ri(rng, 100 + b, 999);
      return { key: textKey(['-', a, b]), ...eq(`${a} ${MINUS} ${b}`, a - b) };
    },
  },
  {
    id: 'w3-hianyzo', grade: 3, group: G_ADD, title: 'Hiányzó szám', instruction: 'Melyik szám hiányzik?',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const s = pick(rng, [100, 200, 300, 500, 600, 800, 1000]);
      const c = ri(rng, 1, s / 10 - 1) * 10 + (rng() < 0.4 ? ri(rng, 1, 9) : 0);
      const hole = blank(2.2);
      const forms: [Inline, number][] = [
        [[`${c} + `, hole, ` = ${num(s)}`], s - c],
        [[hole, ` + ${c} = ${num(s)}`], s - c],
        [[hole, ` ${MINUS} ${c} = ${num(s - c)}`], s],
        [[`${num(s)} ${MINUS} `, hole, ` = ${c}`], s - c],
      ];
      const [body, answer] = forms[form];
      return { key: textKey([form, s, c]), body, answer: [num(answer)] };
    },
  },
  {
    id: 'w3-becsles', grade: 3, group: G_ADD, title: 'Becslés kerek százasokkal', instruction: 'Kerekíts százasra, és számolj!',
    gen: (rng) => {
      const make = () => {
        let n = ri(rng, 101, 899);
        if (n % 100 === 50) n += 1;
        return n;
      };
      const r = (n: number) => Math.round(n / 100) * 100;
      let a = make();
      let b = make();
      if (rng() < 0.5) {
        while (r(a) + r(b) > 1000) b = make();
        return { key: textKey(['+', a, b]), body: [`${a} + ${b} ≈ `, blank(2.4)], answer: [`${r(a)} + ${r(b)} = ${num(r(a) + r(b))}`] };
      }
      if (a < b) [a, b] = [b, a];
      while (r(a) <= r(b)) {
        a = make();
        b = make();
        if (a < b) [a, b] = [b, a];
      }
      return { key: textKey(['-', a, b]), body: [`${a} ${MINUS} ${b} ≈ `, blank(2.4)], answer: [`${r(a)} ${MINUS} ${r(b)} = ${r(a) - r(b)}`] };
    },
  },

  // ─── Szorzás, osztás ───────────────────────────────────────────────────
  {
    id: 'w3-szorzotabla', grade: 3, group: G_MUL, title: 'Szorzótábla',
    gen: (rng) => {
      const a = ri(rng, 2, 10);
      const b = ri(rng, 2, 10);
      return { key: textKey([a, b]), ...eq(`${a} · ${b}`, a * b) };
    },
  },
  {
    id: 'w3-osztas', grade: 3, group: G_MUL, title: 'Osztás a szorzótáblával',
    gen: (rng) => {
      const a = ri(rng, 2, 10);
      const b = ri(rng, 1, 10);
      return { key: textKey([a, b]), ...eq(`${a * b} : ${a}`, b) };
    },
  },
  {
    id: 'w3-maradekos', grade: 3, group: G_MUL, title: 'Maradékos osztás',
    gen: (rng) => {
      const d = ri(rng, 2, 9);
      const q = ri(rng, 1, 9);
      const r = ri(rng, 1, d - 1);
      const n = d * q + r;
      return {
        key: textKey([n, d]),
        body: [`${n} : ${d} = `, blank(1.6), ', maradék: ', blank(1.6)],
        answer: [`${q}, maradék: ${r}`],
      };
    },
  },
  {
    id: 'w3-kerek-szorzas', grade: 3, group: G_MUL, title: 'Kerek számok szorzása, osztása',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      if (form === 0) {
        const b = ri(rng, 2, 9);
        const t = ri(rng, 1, Math.min(9, Math.floor(100 / b))) * 10;
        return { key: textKey([form, t, b]), ...eq(rng() < 0.5 ? `${t} · ${b}` : `${b} · ${t}`, t * b) };
      }
      if (form === 1) {
        const b = ri(rng, 2, 5);
        const h = ri(rng, 1, Math.floor(10 / b)) * 100;
        return { key: textKey([form, h, b]), ...eq(`${h} · ${b}`, h * b) };
      }
      if (form === 2) {
        const a = ri(rng, 2, 9);
        const b = ri(rng, 2, 9);
        return { key: textKey([form, a, b]), ...eq(`${a * b * 10} : ${a}`, b * 10) };
      }
      const a = ri(rng, 2, 5);
      const b = ri(rng, 1, Math.floor(10 / a));
      return { key: textKey([form, a, b]), ...eq(`${a * b * 100} : ${a}`, b * 100) };
    },
  },
  {
    id: 'w3-szorzas-egyjegyu', grade: 3, group: G_MUL, title: 'Szorzás egyjegyű számmal',
    gen: (rng) => {
      const b = ri(rng, 2, 9);
      const a = ri(rng, 11, Math.min(99, Math.floor(400 / b)));
      return { key: textKey([a, b]), ...eq(`${a} · ${b}`, a * b) };
    },
  },
  {
    id: 'w3-sorrend', grade: 3, group: G_MUL, title: 'Műveletek sorrendje, zárójel',
    gen: (rng) => {
      const form = ri(rng, 0, 6);
      const a = ri(rng, 2, 9);
      const b = ri(rng, 2, 9);
      const c = ri(rng, 2, 9);
      const d = ri(rng, 20, 40);
      const forms: [string, number][] = [
        [`${d} + ${a} · ${b}`, d + a * b],
        [`${a} · ${b} ${MINUS} ${c}`, a * b - c],
        [`(${d} + ${a}) · ${b}`, (d + a) * b],
        [`${d + b} ${MINUS} ${a * b} : ${a}`, d],
        [`${a} · (${d} ${MINUS} ${b})`, a * (d - b)],
        [`${a * b} : ${a} + ${d}`, b + d],
        [`${d} ${MINUS} (${a} + ${c})`, d - a - c],
      ];
      const [expr, answer] = forms[form];
      return { key: expr, ...eq(expr, answer) };
    },
  },

  // ─── Római számok ──────────────────────────────────────────────────────
  {
    id: 'w3-romai-olvas', grade: 3, group: G_ROM, title: 'Római számok olvasása', instruction: 'Írd le arab számjegyekkel!',
    gen: (rng) => {
      const n = ri(rng, 4, 100);
      return { key: String(n), ...eq(toRoman(n), n) };
    },
  },
  {
    id: 'w3-romai-iras', grade: 3, group: G_ROM, title: 'Római számok írása', instruction: 'Írd le római számmal!',
    gen: (rng) => {
      const n = ri(rng, 4, 100);
      return { key: String(n), ...eq(String(n), toRoman(n), 3.2) };
    },
  },

  // ─── Negatív számok ────────────────────────────────────────────────────
  {
    id: 'w3-neg-relacio', grade: 3, group: G_NEG, title: 'Melyik a nagyobb?', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      const a = ri(rng, -10, 5);
      let b = ri(rng, -10, 5);
      if (a === b) b = b === 5 ? -b : b + 1;
      if (a >= 0 && b >= 0) b = -b - 1;
      return relation(num(a), a, num(b), b);
    },
  },
  {
    id: 'w3-homerseklet', grade: 3, group: G_NEG, title: 'Hőmérséklet-változás',
    gen: (rng) => {
      const t0 = ri(rng, -8, 8);
      const d = ri(rng, 2, 9);
      const form = ri(rng, 0, 2);
      if (form === 0) {
        return { key: textKey([form, t0, d]), body: [`${num(t0)} °C volt, ${d} fokot melegedett: `, blank(1.8), ' °C'], answer: [`${num(t0 + d)} °C`] };
      }
      if (form === 1) {
        return { key: textKey([form, t0, d]), body: [`${num(t0)} °C volt, ${d} fokot hűlt: `, blank(1.8), ' °C'], answer: [`${num(t0 - d)} °C`] };
      }
      const t1 = t0 + (rng() < 0.5 ? d : -d);
      return {
        key: textKey([form, t0, t1]),
        body: [`${num(t0)} °C → ${num(t1)} °C: `, blank(1.6), ' fokot ', blank(2.6)],
        answer: [`${d} fokot ${t1 > t0 ? 'melegedett' : 'hűlt'}`],
      };
    },
  },
  {
    id: 'w3-neg-szamegyenes', grade: 3, group: G_NEG, title: 'Számegyenes leolvasása', instruction: 'Melyik számot jelöli a betű?',
    gen: (rng) => {
      const line = negativeLine(rng);
      return {
        key: line.key, figure: line.marked,
        body: ['A = ', blank(2), '      B = ', blank(2)],
        answer: [`A = ${num(line.a)},   B = ${num(line.b)}`],
      };
    },
  },
  {
    id: 'w3-neg-jeloles', grade: 3, group: G_NEG, title: 'Számok bejelölése',
    gen: (rng) => {
      const line = negativeLine(rng);
      return {
        key: line.key, figure: line.base, answerFigure: line.marked,
        body: [`Jelöld be:  A = ${num(line.a)},   B = ${num(line.b)}`],
        answer: [],
      };
    },
  },

  // ─── Törtrészek ────────────────────────────────────────────────────────
  {
    id: 'w3-tortresz', grade: 3, group: G_FRAC, title: 'Mennyiség törtrésze',
    gen: (rng) => {
      const d = pick(rng, [2, 3, 4, 5, 10, 2, 4]);
      const m = pick(rng, [2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 50]);
      const n = d * m;
      const k = d > 2 && rng() < 0.4 ? ri(rng, 2, d - 1) : 1;
      const part = (k > 1 ? `${k} ` : '') + PART[d][1];
      return { key: textKey([n, k, d]), body: [`${n}-${nakNek(n)} ${/^[15öÖ]/.test(part) ? 'az' : 'a'} ${part}: `, blank(2)], answer: [num(k * m)] };
    },
  },
  {
    id: 'w3-tortresz-mertek', grade: 3, group: G_FRAC, title: 'Törtrész mértékegységgel', instruction: 'Mennyi ez?',
    gen: (rng) => {
      const [expr, value] = pick(rng, PART_UNITS);
      const unit = value.split(' ')[1];
      return { key: textKey([expr, unit]), body: [`${expr} = `, blank(1.8), ` ${unit}`], answer: [value] };
    },
  },
  {
    id: 'w3-tort-relacio', grade: 3, group: G_FRAC, title: 'Törtrészek összehasonlítása', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const name = (k: number, d: number) => (d === 2 && k === 1 ? 'fél' : `${k} ${PART[d][0]}`);
      if (form === 0) {
        const [d1, d2] = shuffle(rng, [2, 3, 4, 5, 6, 8, 10]).slice(0, 2);
        return relation(name(1, d1), 1 / d1, name(1, d2), 1 / d2);
      }
      if (form === 1) {
        const d = pick(rng, [3, 4, 5, 6, 8, 10]);
        const k1 = ri(rng, 1, d - 1);
        let k2 = ri(rng, 1, d - 1);
        if (k1 === k2) k2 = k2 === 1 ? 2 : k2 - 1;
        return relation(name(k1, d), k1 / d, name(k2, d), k2 / d);
      }
      const d = pick(rng, [4, 6, 8, 10]);
      const k = ri(rng, 1, d - 1);
      return rng() < 0.5 ? relation('fél', 1 / 2, name(k, d), k / d) : relation(name(k, d), k / d, 'fél', 1 / 2);
    },
  },

  // ─── Mérések ───────────────────────────────────────────────────────────
  {
    id: 'w3-hossz', grade: 3, group: G_MEAS, title: 'Hosszúság', instruction: 'Váltsd át!',
    gen: (rng) => conversion(rng, [['m', 'dm', 10], ['m', 'cm', 100], ['dm', 'cm', 10], ['cm', 'mm', 10], ['dm', 'mm', 100]], 1000),
  },
  {
    id: 'w3-tomeg-urtartalom', grade: 3, group: G_MEAS, title: 'Tömeg, űrtartalom', instruction: 'Váltsd át!',
    gen: (rng) => conversion(rng, [['kg', 'dkg', 100], ['l', 'dl', 10], ['dl', 'cl', 10], ['l', 'cl', 100]], 1000),
  },
  {
    id: 'w3-ido', grade: 3, group: G_MEAS, title: 'Idő', instruction: 'Váltsd át!',
    gen: (rng) => conversion(rng, [['óra', 'perc', 60], ['perc', 'másodperc', 60], ['nap', 'óra', 24], ['hét', 'nap', 7], ['év', 'hónap', 12]], 600),
  },
  {
    id: 'w3-ora', grade: 3, group: G_MEAS, title: 'Hány óra van?',
    gen: (rng) => {
      const h = ri(rng, 1, 12);
      const m = ri(rng, 0, 11) * 5;
      return {
        key: textKey([h, m]), figure: { kind: 'clock', h, m },
        body: [blank(1.6), ' óra ', blank(1.6), ' perc'],
        answer: [m ? `${h} óra ${m} perc` : `${h} óra`],
      };
    },
  },

  // ─── Kerület, terület, síkidomok ───────────────────────────────────────
  {
    id: 'w3-kerulet', grade: 3, group: G_GEO, title: 'Téglalap, négyzet kerülete',
    gen: (rng) => {
      const square = rng() < 0.3;
      const b = ri(rng, 2, 9);
      const a = square ? b : b + ri(rng, 1, 8);
      const u = pick(rng, ['cm', 'cm', 'dm', 'm']);
      return {
        key: textKey([a, b, u]),
        figure: { kind: 'rect', a, b, la: [`${a} ${u}`], lb: square ? [] : [`${b} ${u}`] },
        body: [square ? 'Négyzet: K = ' : 'K = ', blank(2.2), ` ${u}`],
        answer: [`K = ${2 * (a + b)} ${u}`],
      };
    },
  },
  {
    id: 'w3-terulet', grade: 3, group: G_GEO, title: 'Terület kis négyzetekkel', instruction: 'Hány 1 cm-es kis négyzet fedi le?',
    gen: (rng) => {
      const b = ri(rng, 2, 6);
      const a = ri(rng, Math.max(2, b), 10);
      return {
        key: textKey([a, b]),
        figure: { kind: 'rect', a, b, la: [`${a} cm`], lb: [`${b} cm`] },
        body: ['T = ', blank(2), ' kis négyzet'],
        answer: [`${b} · ${a} = ${a * b} kis négyzet`],
      };
    },
  },
  {
    id: 'w3-sokszog', grade: 3, group: G_GEO, title: 'Sokszögek', instruction: 'Hány oldala van? Mi a neve?',
    gen: (rng) => {
      const n = ri(rng, 3, 8);
      const gap = 360 / n;
      const start = ri(rng, 0, 35) * 10;
      const angles = Array.from({ length: n }, (_, i) => start + i * gap + ri(rng, -2, 2) * gap * 0.1);
      const stretch = pick(rng, [1, 1.2, 1.4]);
      const pts = angles.map((deg): [number, number] => {
        const t = (deg * Math.PI) / 180;
        return [Math.round(Math.cos(t) * 10 * stretch * 10) / 10, Math.round(Math.sin(t) * 10 * 10) / 10];
      });
      const figure: PolygonFigure = { kind: 'polygon', pts, h: 20 };
      return {
        key: textKey([n, ...pts.flat()]), figure,
        body: ['Oldalai: ', blank(1.4), ' db,   neve: ', blank(3.4)],
        answer: [`${n} oldal, ${POLY_NAMES[n]}`],
      };
    },
  },

  // ─── Válogatások, lehetőségek ──────────────────────────────────────────
  {
    id: 'w3-kartyak', grade: 3, group: G_SORT, title: 'Hányféle szám rakható ki?', instruction: 'Egy kártyát egyszer használhatsz.',
    gen: (rng) => {
      const zero = rng() < 0.35;
      const pool = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
      const cards = (zero ? [0, pool[0], pool[1]] : pool.slice(0, 3)).sort((x, y) => x - y);
      const numbers: number[] = [];
      for (const x of cards) for (const y of cards) if (x !== y && x !== 0) numbers.push(10 * x + y);
      return {
        key: cards.join(','),
        body: [`Kártyák: ${cards.join(', ')}. Kétjegyű számok: `, blank(1.4), ' db'],
        answer: [`${numbers.length} db: ${numbers.join(', ')}`],
      };
    },
  },
];
