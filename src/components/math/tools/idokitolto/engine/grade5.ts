/**
 * 5. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 */
import type { Inline } from '@/lib/vectorPdf/types';
import type { Figure, NumberLineFigure, Rng, Task, TaskType } from './types';
import { BOX, MINUS, blank, frac, fracAnswer, gcd, mixed, nakNek, num, par, pick, ri, shuffle } from './util';

const eq = (expr: Inline | string, answer: Inline | string | number, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [...(typeof expr === 'string' ? [expr] : expr), ' = ', blank(w)],
  answer: typeof answer === 'number' ? [num(answer)] : typeof answer === 'string' ? [answer] : answer,
});

const textKey = (parts: (string | number)[]) => parts.join('|');

/** Egy tört a számegyenesről leolvasva: egyszerűsítve, 1 fölött vegyes számként. */
function lineFraction(i: number, d: number): Inline {
  const whole = Math.floor(i / d);
  const rem = i % d;
  if (rem === 0) return [String(whole)];
  const g = gcd(rem, d);
  return whole ? mixed(whole, rem / g, d / g) : [frac(rem / g, d / g)];
}

function twoPoints(rng: Rng, lowMin: number, lowMax: number, highMin: number, highMax: number, skip: number[] = []) {
  const from = (a: number, b: number) => {
    const all = [];
    for (let i = a; i <= b; i++) if (!skip.includes(i)) all.push(i);
    return pick(rng, all);
  };
  return [from(lowMin, lowMax), from(highMin, highMax)] as const;
}

/** Egész számos számegyenes: 12 köz, a 0 és még egy beosztás van megszámozva. */
function integerLine(rng: Rng) {
  const step = pick(rng, [1, 1, 2, 5, 10]);
  const zero = ri(rng, 4, 8);
  const unit = pick(rng, [1, 2]);
  const value = (i: number) => (i - zero) * step;
  const [ia, ib] = twoPoints(rng, 0, zero - 1, zero + 1, 12, [zero + unit]);
  const base: NumberLineFigure = {
    kind: 'numberline', n: 12,
    labels: [{ i: zero, text: ['0'] }, { i: zero + unit, text: [num(value(zero + unit))] }],
    points: [],
  };
  const marked: Figure = { ...base, points: [{ i: ia, name: 'A' }, { i: ib, name: 'B' }] };
  return { base, marked, a: value(ia), b: value(ib), key: textKey([step, zero, unit, ia, ib]) };
}

/** Törtes számegyenes 0-tól 2-ig, az egészek d egyenlő részre osztva. */
function fractionLine(rng: Rng) {
  const d = pick(rng, [3, 4, 5, 6, 8]);
  const [ia, ib] = twoPoints(rng, 1, d - 1, d + 1, 2 * d - 1);
  const base: NumberLineFigure = {
    kind: 'numberline', n: 2 * d, major: d,
    labels: [{ i: 0, text: ['0'] }, { i: d, text: ['1'] }, { i: 2 * d, text: ['2'] }],
    points: [],
  };
  const marked: Figure = { ...base, points: [{ i: ia, name: 'A' }, { i: ib, name: 'B' }] };
  return { base, marked, d, ia, ib, key: textKey([d, ia, ib]) };
}

const UNITS_LENGTH: [string, string, number][] = [
  ['km', 'm', 1000], ['m', 'dm', 10], ['m', 'cm', 100], ['dm', 'cm', 10], ['cm', 'mm', 10], ['m', 'mm', 1000], ['dm', 'mm', 100],
];
const UNITS_MASS_VOLUME: [string, string, number][] = [
  ['t', 'kg', 1000], ['kg', 'dkg', 100], ['kg', 'g', 1000], ['dkg', 'g', 10],
  ['hl', 'l', 100], ['l', 'dl', 10], ['l', 'cl', 100], ['l', 'ml', 1000], ['dl', 'cl', 10], ['dl', 'ml', 100],
];
const UNITS_AREA: [string, string, number][] = [
  ['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['cm²', 'mm²', 100], ['m²', 'cm²', 10000], ['ha', 'm²', 10000], ['km²', 'ha', 100],
];
const UNIT_VALUES = [2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 20, 25, 40, 0.5, 1.5, 2.5, 3.5, 0.2, 0.4, 0.8, 1.2, 4.5, 7.5, 0.25, 0.75];

function conversion(rng: Rng, table: [string, string, number][]): Task {
  const [big, small, factor] = pick(rng, table);
  const x = pick(rng, UNIT_VALUES);
  const toSmall = rng() < 0.6;
  const [from, fromUnit, to, toUnit] = toSmall ? [x, big, x * factor, small] : [x * factor, small, x, big];
  return {
    key: textKey([from, fromUnit, toUnit]),
    body: [`${num(from)} ${fromUnit} = `, blank(3), ` ${toUnit}`],
    answer: [`${num(to)} ${toUnit}`],
  };
}

const rectFigure = (a: number, b: number, unit: string, square = false): Figure => ({
  kind: 'rect', a, b, la: [`${a} ${unit}`], lb: square ? [] : [`${b} ${unit}`],
});

const G_NATURAL = 'Természetes számok';
const G_PROPS = 'Műveleti tulajdonságok';
const G_INT = 'Egész számok';
const G_FRAC = 'Törtek';
const G_DEC = 'Tizedes törtek';
const G_LINE = 'Számegyenes';
const G_GEO = 'Kerület, terület';
const G_UNIT = 'Mértékegységek';

export const GRADE5: TaskType[] = [
  // ─── Természetes számok ────────────────────────────────────────────────
  {
    id: 'w5-szorzas', grade: 5, group: G_NATURAL, title: 'Szorzótábla',
    gen: (rng) => {
      const a = ri(rng, 2, 12);
      const b = ri(rng, 2, 9);
      return { key: textKey([a, b]), ...eq(`${a} · ${b}`, a * b) };
    },
  },
  {
    id: 'w5-osztas', grade: 5, group: G_NATURAL, title: 'Osztás',
    gen: (rng) => {
      const a = ri(rng, 2, 9);
      const b = ri(rng, 2, 12);
      return { key: textKey([a, b]), ...eq(`${a * b} : ${a}`, b) };
    },
  },
  {
    id: 'w5-kerek', grade: 5, group: G_NATURAL, title: 'Kerek számok szorzása, osztása',
    gen: (rng) => {
      const a = ri(rng, 2, 9) * pick(rng, [10, 100]);
      const b = ri(rng, 2, 9) * pick(rng, [1, 10]);
      if (rng() < 0.55) return { key: textKey(['m', a, b]), ...eq(`${num(a)} · ${num(b)}`, a * b, 3.4) };
      return { key: textKey(['d', a, b]), ...eq(`${num(a * b)} : ${num(b)}`, a, 3.4) };
    },
  },
  {
    id: 'w5-ketjegyu', grade: 5, group: G_NATURAL, title: 'Kétjegyű szorzása egyjegyűvel',
    gen: (rng) => {
      const a = ri(rng, 12, 49);
      const b = ri(rng, 2, 9);
      return { key: textKey([a, b]), ...eq(`${a} · ${b}`, a * b) };
    },
  },
  {
    id: 'w5-hianyzo', grade: 5, group: G_NATURAL, title: 'Hiányzó szám', instruction: 'Melyik szám hiányzik?',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      const a = ri(rng, 3, 9);
      const b = ri(rng, 3, 12);
      const s = pick(rng, [100, 200, 500, 1000]);
      const c = ri(rng, 11, s - 11);
      const hole = blank(2.2);
      const forms: [Inline, number][] = [
        [[hole, ` · ${a} = ${a * b}`], b],
        [[`${a * b} : `, hole, ` = ${a}`], b],
        [[`${c} + `, hole, ` = ${num(s)}`], s - c],
        [[hole, ` ${MINUS} ${c} = ${num(s - c)}`], s],
        [[`${num(s)} ${MINUS} `, hole, ` = ${c}`], s - c],
      ];
      const [body, answer] = forms[form];
      return { key: textKey([form, a, b, s, form > 1 ? c : 0]), body, answer: [num(answer)] };
    },
  },
  {
    id: 'w5-sorrend', grade: 5, group: G_NATURAL, title: 'Műveleti sorrend',
    gen: (rng) => {
      const form = ri(rng, 0, 6);
      const a = ri(rng, 2, 9);
      const b = ri(rng, 2, 9);
      const d = ri(rng, 11, 30);
      const c = Math.min(ri(rng, 2, 9), a * b - 1);
      const forms: [string, number][] = [
        [`${d} + ${a} · ${b}`, d + a * b],
        [`${a} · ${b} ${MINUS} ${c}`, a * b - c],
        [`(${d} + ${a}) · ${b}`, (d + a) * b],
        [`${d + b} ${MINUS} ${a * b} : ${a}`, d],
        [`${a} · (${d} ${MINUS} ${b})`, a * (d - b)],
        [`(${a * b - c} + ${c}) : ${a}`, b],
        [`${a} · ${b} + ${c} · ${a}`, a * b + c * a],
      ];
      const [expr, answer] = forms[form];
      return { key: expr, ...eq(expr, answer) };
    },
  },
  {
    id: 'w5-kerekites', grade: 5, group: G_NATURAL, title: 'Kerekítés',
    gen: (rng) => {
      const [place, unit] = pick(rng, [['tízesre', 10], ['százasra', 100], ['ezresre', 1000]] as const);
      let n = ri(rng, unit * 2, 99999);
      if (n % unit === 0) n += ri(rng, 1, unit - 1);
      const rounded = Math.round(n / unit) * unit;
      return { key: textKey([n, unit]), body: [`${num(n)} ≈ `, blank(3.2), ` (${place})`], answer: [num(rounded)] };
    },
  },

  // ─── Műveleti tulajdonságok ────────────────────────────────────────────
  {
    id: 'w5-ugyesen', grade: 5, group: G_PROPS, title: 'Számolj ügyesen!', instruction: 'Keresd a kerek párokat!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const a = ri(rng, 11, 89);
        const b = ri(rng, 12, 95);
        const c = (a % 10 === 0 ? 200 : 100) - a;
        return { key: textKey(['s', a, b]), ...eq(`${a} + ${b} + ${c}`, a + b + c, 3) };
      }
      if (form === 1) {
        const [p, q] = pick(rng, [[25, 4], [5, 2], [50, 2], [5, 20], [125, 8], [4, 25], [2, 5]]);
        const n = pick(rng, [3, 6, 7, 9, 11, 12, 13, 17, 19, 23]);
        return { key: textKey(['p', p, n, q]), ...eq(`${p} · ${n} · ${q}`, p * n * q, 3) };
      }
      const b = ri(rng, 11, 89);
      const total = ri(rng, 2, 9) * 100 + ri(rng, 1, 9) * 10;
      return { key: textKey(['d', total, b]), ...eq(`${total} ${MINUS} ${b} ${MINUS} ${100 - b}`, total - 100, 3) };
    },
  },
  {
    id: 'w5-szettagolas', grade: 5, group: G_PROPS, title: 'Széttagolás, kiemelés', instruction: 'Pótold a hiányzó számot!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const a = ri(rng, 3, 9);
      const t = pick(rng, [10, 20, 30, 40, 50]);
      const e = ri(rng, 2, 8);
      const hole = blank(2);
      const forms: [Inline, number][] = [
        [[`${a} · ${t + e} = ${a} · ${t} + ${a} · `, hole], e],
        [[`${a} · ${e} + ${a} · ${t - e} = ${a} · `, hole], t],
        [[`${a} · ${t - 1} = ${a} · ${t} ${MINUS} ${a} · `, hole], 1],
        [[`(${t} + ${e}) · ${a} = `, hole, ` · ${a} + ${e} · ${a}`], t],
      ];
      const [body, answer] = forms[form];
      return { key: textKey([form, a, t, form === 2 ? 0 : e]), body, answer: [num(answer)] };
    },
  },
  {
    id: 'w5-felcsereles', grade: 5, group: G_PROPS, title: 'Felcserélés, csoportosítás', instruction: 'Pótold a hiányzó számot!',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      const [a, b, c] = shuffle(rng, [ri(rng, 12, 29), ri(rng, 31, 58), ri(rng, 61, 95)]);
      const [x, y, z] = shuffle(rng, [ri(rng, 2, 4), ri(rng, 5, 7), ri(rng, 8, 12)]);
      const hole = blank(2);
      const forms: [Inline, number][] = [
        [[`${a} + ${b} = ${b} + `, hole], a],
        [[`(${a} + ${b}) + ${c} = ${a} + (`, hole, ` + ${c})`], b],
        [[`${x} · ${y} = `, hole, ` · ${x}`], y],
        [[`(${x} · ${y}) · ${z} = ${x} · (${y} · `, hole, ')'], z],
        [[`${a} + ${b} + ${c} = ${c} + `, hole, ` + ${a}`], b],
      ];
      const [body, answer] = forms[form];
      return { key: textKey([form, a, b, c, x, y, z]), body, answer: [num(answer)] };
    },
  },

  // ─── Egész számok ──────────────────────────────────────────────────────
  {
    id: 'w5-egesz-osszeadas', grade: 5, group: G_INT, title: 'Egész számok összeadása',
    gen: (rng) => {
      const a = ri(rng, 1, 15) * (rng() < 0.6 ? -1 : 1);
      const b = ri(rng, 1, 15) * (a > 0 || rng() < 0.5 ? -1 : 1);
      return { key: textKey([a, b]), ...eq(`${par(a)} + ${par(b)}`, a + b) };
    },
  },
  {
    id: 'w5-egesz-kivonas', grade: 5, group: G_INT, title: 'Egész számok kivonása',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const p = ri(rng, 1, 12);
      const q = ri(rng, 1, 15);
      const [a, b] = form === 0 ? [p, p + q] : form === 1 ? [-p, q] : [rng() < 0.5 ? p : -p, -q];
      return { key: textKey([a, b]), ...eq(`${par(a)} ${MINUS} ${par(b)}`, a - b) };
    },
  },
  {
    id: 'w5-egesz-abszolut', grade: 5, group: G_INT, title: 'Abszolút érték, ellentett',
    gen: (rng) => {
      const form = ri(rng, 0, 4);
      const a = ri(rng, 1, 20) * (rng() < 0.7 ? -1 : 1);
      const b = ri(rng, 1, 20) * (rng() < 0.5 ? -1 : 1);
      const forms: [string, number][] = [
        [`|${num(a)}|`, Math.abs(a)],
        [`${MINUS}(${num(a)})`, -a],
        [`|${num(a)}| + |${num(b)}|`, Math.abs(a) + Math.abs(b)],
        [`${MINUS}|${num(a)}|`, -Math.abs(a)],
        [`|${num(a)}| ${MINUS} |${num(b)}|`, Math.abs(a) - Math.abs(b)],
      ];
      const [expr, answer] = forms[form];
      return { key: expr, ...eq(expr, answer) };
    },
  },
  {
    id: 'w5-egesz-relacio', grade: 5, group: G_INT, title: 'Egész számok összehasonlítása', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      const a = ri(rng, -20, 9);
      let b = ri(rng, -20, 9);
      if (a === b) b += 1;
      return {
        key: textKey([a, b]),
        body: [`${num(a)} `, BOX, ` ${num(b)}`],
        answer: [`${num(a)} ${a < b ? '<' : '>'} ${num(b)}`],
      };
    },
  },

  // ─── Törtek ────────────────────────────────────────────────────────────
  {
    id: 'w5-tort-egyszerusites', grade: 5, group: G_FRAC, title: 'Törtek egyszerűsítése', instruction: 'Egyszerűsíts, ameddig lehet!',
    gen: (rng) => {
      const q = ri(rng, 2, 9);
      let p = ri(rng, 1, q - 1);
      while (gcd(p, q) !== 1) p = ri(rng, 1, q - 1);
      const k = ri(rng, 2, 6);
      return { key: textKey([p * k, q * k]), ...eq([frac(p * k, q * k)], [frac(p, q)], 2.2) };
    },
  },
  {
    id: 'w5-tort-bovites', grade: 5, group: G_FRAC, title: 'Törtek bővítése', instruction: 'Melyik szám hiányzik?',
    gen: (rng) => {
      const q = ri(rng, 2, 9);
      const p = ri(rng, 1, q - 1);
      const k = ri(rng, 2, 6);
      const top = rng() < 0.6;
      return {
        key: textKey([p, q, k, top ? 1 : 0]),
        body: [frac(p, q), ' = ', top ? { t: 'frac', n: [BOX], d: [String(q * k)] } : { t: 'frac', n: [String(p * k)], d: [BOX] }],
        answer: [num(top ? p * k : q * k)],
      };
    },
  },
  {
    id: 'w5-tort-osszeadas', grade: 5, group: G_FRAC, title: 'Egyenlő nevezőjű törtek összeadása',
    gen: (rng) => {
      const d = ri(rng, 3, 12);
      const a = ri(rng, 1, d - 1);
      const b = ri(rng, 1, d - 1);
      return { key: textKey([a, b, d]), ...eq([frac(a, d), ' + ', frac(b, d)], fracAnswer(a + b, d), 2.2) };
    },
  },
  {
    id: 'w5-tort-kivonas', grade: 5, group: G_FRAC, title: 'Egyenlő nevezőjű törtek kivonása',
    gen: (rng) => {
      const d = ri(rng, 3, 12);
      const a = ri(rng, 2, d + 3);
      const b = ri(rng, 1, a - 1);
      return { key: textKey([a, b, d]), ...eq([frac(a, d), ` ${MINUS} `, frac(b, d)], fracAnswer(a - b, d), 2.2) };
    },
  },
  {
    id: 'w5-tort-kulonbozo', grade: 5, group: G_FRAC, title: 'Különböző nevezőjű törtek', instruction: 'Bővíts közös nevezőre!',
    gen: (rng) => {
      const d1 = ri(rng, 2, 6);
      const k = ri(rng, 2, 3);
      const d2 = d1 * k;
      const a = ri(rng, 1, d1 - 1);
      const b = ri(rng, 1, d2 - 1);
      const plus = rng() < 0.55 || a * k <= b;
      const first = rng() < 0.5;
      if (plus) {
        const terms: Inline = first ? [frac(a, d1), ' + ', frac(b, d2)] : [frac(b, d2), ' + ', frac(a, d1)];
        return { key: textKey(['+', a, d1, b, d2, first ? 1 : 0]), ...eq(terms, fracAnswer(a * k + b, d2), 2.2) };
      }
      return { key: textKey(['-', a, d1, b, d2]), ...eq([frac(a, d1), ` ${MINUS} `, frac(b, d2)], fracAnswer(a * k - b, d2), 2.2) };
    },
  },
  {
    id: 'w5-tort-vegyes', grade: 5, group: G_FRAC, title: 'Vegyes szám és áltört', instruction: 'Írd át a másik alakba!',
    gen: (rng) => {
      const d = ri(rng, 2, 9);
      const whole = ri(rng, 1, 5);
      let r = ri(rng, 1, d - 1);
      while (gcd(r, d) !== 1) r = ri(rng, 1, d - 1);
      const improper = frac(whole * d + r, d);
      const toMixed = rng() < 0.5;
      return {
        key: textKey([whole, r, d, toMixed ? 1 : 0]),
        ...(toMixed ? eq([improper], mixed(whole, r, d), 2.4) : eq(mixed(whole, r, d), [improper], 2.4)),
      };
    },
  },
  {
    id: 'w5-tort-relacio', grade: 5, group: G_FRAC, title: 'Törtek összehasonlítása', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const d = ri(rng, 3, 9);
      let [n1, d1, n2, d2] = [ri(rng, 1, d - 1), d, ri(rng, 1, d - 1), d];
      if (form === 0 && n1 === n2) n2 = n2 === d - 1 ? n2 - 1 : n2 + 1;
      if (form === 1) [n1, d1, n2, d2] = [n1, d, n1, d + ri(rng, 1, 4)];
      if (form === 2) {
        const k = ri(rng, 2, 3);
        [n2, d2] = [Math.max(1, n1 * k + ri(rng, -1, 1)), d * k];
      }
      const diff = n1 * d2 - n2 * d1;
      const sign = diff < 0 ? '<' : diff > 0 ? '>' : '=';
      const swap = rng() < 0.5;
      const left = swap ? frac(n2, d2) : frac(n1, d1);
      const right = swap ? frac(n1, d1) : frac(n2, d2);
      const shown = swap && sign !== '=' ? (sign === '<' ? '>' : '<') : sign;
      return { key: textKey([n1, d1, n2, d2, swap ? 1 : 0]), body: [left, ' ', BOX, ' ', right], answer: [left, ` ${shown} `, right] };
    },
  },
  {
    id: 'w5-tort-resz', grade: 5, group: G_FRAC, title: 'Mennyiség törtrésze',
    gen: (rng) => {
      const q = ri(rng, 2, 9);
      let p = ri(rng, 1, q - 1);
      while (gcd(p, q) !== 1) p = ri(rng, 1, q - 1);
      const k = ri(rng, 2, 9);
      const n = q * k;
      return { key: textKey([p, q, n]), body: [`${n}-${nakNek(n)} a `, frac(p, q), ' része: ', blank(2.2)], answer: [num(p * k)] };
    },
  },
  {
    id: 'w5-tort-egesszel', grade: 5, group: G_FRAC, title: 'Tört szorzása, osztása egész számmal',
    gen: (rng) => {
      const d = ri(rng, 3, 11);
      const a = ri(rng, 1, d - 1);
      const k = ri(rng, 2, 5);
      if (rng() < 0.55) return { key: textKey(['m', k, a, d]), ...eq([`${k} · `, frac(a, d)], fracAnswer(k * a, d), 2.2) };
      return { key: textKey(['d', k, a, d]), ...eq([frac(a * k, d), ` : ${k}`], fracAnswer(a, d), 2.2) };
    },
  },

  // ─── Tizedes törtek ────────────────────────────────────────────────────
  {
    id: 'w5-tizedes-osszeadas', grade: 5, group: G_DEC, title: 'Tizedes törtek összeadása, kivonása',
    gen: (rng) => {
      const fine = rng() < 0.4;
      const a = fine ? ri(rng, 11, 499) : ri(rng, 2, 99) * 10;
      const b = ri(rng, 2, 99) * 10;
      if (rng() < 0.55) return { key: textKey(['+', a, b]), ...eq(`${num(a / 100)} + ${num(b / 100)}`, (a + b) / 100) };
      const [hi, lo] = a > b ? [a, b] : [b + a, a];
      return { key: textKey(['-', hi, lo]), ...eq(`${num(hi / 100)} ${MINUS} ${num(lo / 100)}`, (hi - lo) / 100) };
    },
  },
  {
    id: 'w5-tizedes-tizzel', grade: 5, group: G_DEC, title: 'Szorzás, osztás 10-zel, 100-zal, 1000-rel',
    gen: (rng) => {
      const v = ri(rng, 12, 9999) / pick(rng, [10, 100, 1000]);
      const p = pick(rng, [10, 100, 1000]);
      if (rng() < 0.5) return { key: textKey(['m', v, p]), ...eq(`${num(v)} · ${num(p)}`, v * p, 3.2) };
      const q = pick(rng, [10, 100]);
      return { key: textKey(['d', v, q]), ...eq(`${num(v)} : ${num(q)}`, v / q, 3.6) };
    },
  },
  {
    id: 'w5-tizedes-tort', grade: 5, group: G_DEC, title: 'Tizedes tört és közönséges tört', instruction: 'Írd át a másik alakba!',
    gen: (rng) => {
      const d = pick(rng, [10, 100, 100, 1000]);
      let k = ri(rng, 1, d === 10 ? 9 : 99);
      if (k % 10 === 0) k += 1;
      if (rng() < 0.5) {
        const g = gcd(k, d);
        const answer: Inline = g > 1 ? [frac(k, d), ' = ', frac(k / g, d / g)] : [frac(k, d)];
        return { key: textKey(['f', k, d]), ...eq(num(k / d), answer, 2.4) };
      }
      return { key: textKey(['d', k, d]), ...eq([frac(k, d)], num(k / d), 2.8) };
    },
  },

  // ─── Számegyenes ───────────────────────────────────────────────────────
  {
    id: 'w5-szamegyenes-egesz', grade: 5, group: G_LINE, title: 'Egész számok leolvasása', instruction: 'Melyik számot jelöli a betű?',
    gen: (rng) => {
      const line = integerLine(rng);
      return {
        key: line.key, figure: line.marked,
        body: ['A = ', blank(2.2), '      B = ', blank(2.2)],
        answer: [`A = ${num(line.a)},   B = ${num(line.b)}`],
      };
    },
  },
  {
    id: 'w5-szamegyenes-tort', grade: 5, group: G_LINE, title: 'Törtek leolvasása', instruction: 'Melyik számot jelöli a betű?',
    gen: (rng) => {
      const line = fractionLine(rng);
      return {
        key: line.key, figure: line.marked,
        body: ['A = ', blank(2.2), '      B = ', blank(2.2)],
        answer: ['A = ', ...lineFraction(line.ia, line.d), ',   B = ', ...lineFraction(line.ib, line.d)],
      };
    },
  },
  {
    id: 'w5-szamegyenes-tizedes', grade: 5, group: G_LINE, title: 'Tizedes törtek leolvasása', instruction: 'Melyik számot jelöli a betű?',
    gen: (rng) => {
      const start = ri(rng, 0, 8);
      const [ia, ib] = twoPoints(rng, 1, 9, 11, 19);
      const figure: Figure = {
        kind: 'numberline', n: 20, major: 10,
        labels: [0, 1, 2].map((j) => ({ i: j * 10, text: [num(start + j)] })),
        points: [{ i: ia, name: 'A' }, { i: ib, name: 'B' }],
      };
      return {
        key: textKey([start, ia, ib]), figure,
        body: ['A = ', blank(2.2), '      B = ', blank(2.2)],
        answer: [`A = ${num(start + ia / 10)},   B = ${num(start + ib / 10)}`],
      };
    },
  },
  {
    id: 'w5-szamegyenes-jeloles', grade: 5, group: G_LINE, title: 'Egész számok bejelölése',
    gen: (rng) => {
      const line = integerLine(rng);
      return {
        key: line.key, figure: line.base, answerFigure: line.marked,
        body: [`Jelöld be:  A = ${num(line.a)},   B = ${num(line.b)}`],
        answer: [],
      };
    },
  },
  {
    id: 'w5-szamegyenes-tort-jeloles', grade: 5, group: G_LINE, title: 'Törtek bejelölése',
    gen: (rng) => {
      const line = fractionLine(rng);
      return {
        key: line.key, figure: line.base, answerFigure: line.marked,
        body: ['Jelöld be:  A = ', ...lineFraction(line.ia, line.d), ',   B = ', ...lineFraction(line.ib, line.d)],
        answer: [],
      };
    },
  },

  // ─── Kerület, terület ──────────────────────────────────────────────────
  {
    id: 'w5-teglalap-kerulet', grade: 5, group: G_GEO, title: 'Téglalap kerülete',
    gen: (rng) => {
      const b = ri(rng, 2, 9);
      const a = b + ri(rng, 1, 8);
      const u = pick(rng, ['cm', 'cm', 'm', 'dm', 'mm']);
      return { key: textKey([a, b, u]), figure: rectFigure(a, b, u), body: ['K = ', blank(2.4), ` ${u}`], answer: [`K = ${2 * (a + b)} ${u}`] };
    },
  },
  {
    id: 'w5-teglalap-terulet', grade: 5, group: G_GEO, title: 'Téglalap területe',
    gen: (rng) => {
      const b = ri(rng, 2, 9);
      const a = b + ri(rng, 1, 8);
      const u = pick(rng, ['cm', 'cm', 'm', 'dm', 'mm']);
      return { key: textKey([a, b, u]), figure: rectFigure(a, b, u), body: ['T = ', blank(2.4), ` ${u}²`], answer: [`T = ${a * b} ${u}²`] };
    },
  },
  {
    id: 'w5-negyzet', grade: 5, group: G_GEO, title: 'Négyzet kerülete és területe',
    gen: (rng) => {
      const a = ri(rng, 2, 15);
      const u = pick(rng, ['cm', 'cm', 'm', 'dm', 'mm']);
      return {
        key: textKey([a, u]), figure: rectFigure(a, a, u, true),
        body: ['K = ', blank(2.2), ` ${u},   T = `, blank(2.2), ` ${u}²`],
        answer: [`K = ${4 * a} ${u},   T = ${a * a} ${u}²`],
      };
    },
  },
  {
    id: 'w5-hianyzo-oldal', grade: 5, group: G_GEO, title: 'Hiányzó oldal', instruction: 'Mekkora a hiányzó oldal?',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      const a = ri(rng, 3, 12);
      const b = ri(rng, 2, 9);
      const u = pick(rng, ['cm', 'cm', 'm', 'dm']);
      const forms: [Inline, string][] = [
        [[`Téglalap: T = ${a * b} ${u}², a = ${a} ${u}, b = `, blank(2.2), ` ${u}`], `b = ${b} ${u}`],
        [[`Téglalap: K = ${2 * (a + b)} ${u}, a = ${a} ${u}, b = `, blank(2.2), ` ${u}`], `b = ${b} ${u}`],
        [[`Négyzet: K = ${4 * a} ${u}, a = `, blank(2.2), ` ${u}`], `a = ${a} ${u}`],
      ];
      const [body, answer] = forms[form];
      return { key: textKey([form, a, form === 2 ? 0 : b, u]), body, answer: [answer] };
    },
  },

  // ─── Mértékegységek ────────────────────────────────────────────────────
  { id: 'w5-mertek-hossz', grade: 5, group: G_UNIT, title: 'Hosszúság', instruction: 'Váltsd át!', gen: (rng) => conversion(rng, UNITS_LENGTH) },
  { id: 'w5-mertek-tomeg', grade: 5, group: G_UNIT, title: 'Tömeg, űrtartalom', instruction: 'Váltsd át!', gen: (rng) => conversion(rng, UNITS_MASS_VOLUME) },
  { id: 'w5-mertek-terulet', grade: 5, group: G_UNIT, title: 'Terület', instruction: 'Váltsd át!', gen: (rng) => conversion(rng, UNITS_AREA) },
];
