/**
 * 4. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * Számkör: 10 000. Kerekítés, kerek számok szorzása-osztása, kétjegyű · egyjegyű,
 * maradékos osztás, törtek (törtvonallal), negatív számok, mértékegységek (km, t, hl, idő),
 * kerület, terület négyzetrácson, óra percre pontosan.
 */
import type { Inline, MNode } from '@/lib/vectorPdf/types';
import type { Figure, NumberLineFigure, PolygonFigure, Rng, Task, TaskType } from './types';
import { BOX, MINUS, blank, frac, gcd, nakNek, num, pick, ri, shuffle } from './util';
import { conversion, relation, type Unit } from './grade3';

const eq = (expr: Inline | string, answer: number | string | Inline, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [...(typeof expr === 'string' ? [expr] : expr), ' = ', blank(w)],
  answer: typeof answer === 'number' ? [num(answer)] : typeof answer === 'string' ? [answer] : answer,
});

const textKey = (parts: (string | number)[]) => parts.join('|');

/** Tört kitöltendő számlálóval. */
const fracBoxTop = (d: number): MNode => ({ t: 'frac', n: [BOX], d: [String(d)] });

/** Reláció két tört között (a kulcs a két tört). */
function fracRelation(n1: number, d1: number, n2: number, d2: number): Task {
  const diff = n1 * d2 - n2 * d1;
  const sign = diff < 0 ? '<' : diff > 0 ? '>' : '=';
  return {
    key: textKey([n1, d1, n2, d2]),
    body: [frac(n1, d1), ' ', BOX, ' ', frac(n2, d2)],
    answer: [frac(n1, d1), ` ${sign} `, frac(n2, d2)],
  };
}

/** Egész számos számegyenes: 12 köz, a 0 és még egy beosztás megszámozva. */
function integerLine(rng: Rng) {
  const step = pick(rng, [1, 2, 5, 10, 100]);
  const zero = ri(rng, 4, 8);
  const ia = ri(rng, 0, zero - 1);
  const ib = ri(rng, zero + 2, 12);
  const base: NumberLineFigure = {
    kind: 'numberline', n: 12,
    labels: [{ i: zero, text: ['0'] }, { i: zero + 1, text: [num(step)] }],
    points: [],
  };
  const [first, second] = rng() < 0.5 ? [ia, ib] : [ib, ia];
  const marked: Figure = { ...base, points: [{ i: first, name: 'A' }, { i: second, name: 'B' }] };
  return { base, marked, a: (first - zero) * step, b: (second - zero) * step, key: textKey([step, zero, first, second]) };
}

/** Óraállás 12 órás számlapon (1–12) adott perccel eltolva. */
function shiftClock(h: number, m: number, delta: number): [number, number] {
  const total = ((((h % 12) * 60 + m + delta) % 720) + 720) % 720;
  const hh = Math.floor(total / 60);
  return [hh === 0 ? 12 : hh, total % 60];
}

const timeText = (h: number, m: number) => (m ? `${h} óra ${m} perc` : `${h} óra`);

/** Átváltás vagy összetett alakra bontás (2350 m = 2 km 350 m). */
function conversion4(rng: Rng, table: Unit[]): Task {
  const big = table.filter((u) => u[2] >= 10);
  if (rng() < 0.25 && big.length) {
    const [b, s, f] = pick(rng, big);
    const p = ri(rng, 1, Math.min(9, Math.floor(9999 / f)));
    const q = ri(rng, 1, f - 1);
    return {
      key: textKey(['r', p, b, q, s]),
      body: [`${num(p * f + q)} ${s} = `, blank(1.4), ` ${b} `, blank(1.8), ` ${s}`],
      answer: [`${p} ${b} ${q} ${s}`],
    };
  }
  return conversion(rng, table, 10000);
}

const SUFFIX: Record<number, string> = { 2: 'vel', 5: 'tel', 10: 'zel' };
const ITEMS = ['füzet', 'ceruza', 'kifli', 'radír', 'matrica', 'zsemle', 'toll'];

/** Törtrész mértékegységgel: [nagyobb, kisebb, váltószám]. */
const FRAC_UNITS: Unit[] = [
  ['óra', 'perc', 60], ['nap', 'óra', 24], ['perc', 'másodperc', 60], ['kg', 'dkg', 100], ['kg', 'g', 1000],
  ['t', 'kg', 1000], ['m', 'cm', 100], ['km', 'm', 1000], ['l', 'dl', 10], ['l', 'cl', 100], ['l', 'ml', 1000], ['hl', 'l', 100],
];

const G_NUM = 'Számok 10 000-ig';
const G_ADD = 'Összeadás, kivonás';
const G_MUL = 'Szorzás, osztás';
const G_FRAC = 'Törtek';
const G_NEG = 'Negatív számok';
const G_MEAS = 'Mérések';
const G_GEO = 'Kerület, terület';

export const GRADE4: TaskType[] = [
  // ─── Számok 10 000-ig ──────────────────────────────────────────────────
  {
    id: 'w4-helyiertek', grade: 4, group: G_NUM, title: 'Ezresek, százasok, tízesek, egyesek', instruction: 'Pótold a hiányzó számot!',
    gen: (rng) => {
      const digits = [ri(rng, 1, 9), ri(rng, 0, 9), ri(rng, 0, 9), ri(rng, 0, 9)];
      const [e, s, t, g] = digits;
      const n = 1000 * e + 100 * s + 10 * t + g;
      if (rng() < 0.5) return { key: textKey(['a', n]), ...eq(`${e} ezres ${s} százas ${t} tízes ${g} egyes`, n) };
      const values = [1000 * e, 100 * (s || 5), 10 * (t || 2), g || 7];
      const m = values.reduce((x, y) => x + y, 0);
      const hole = ri(rng, 0, 3);
      const body: Inline = [`${num(m)} = `];
      values.forEach((v, i) => {
        if (i) body.push(' + ');
        body.push(i === hole ? blank(2) : num(v));
      });
      return { key: textKey(['b', m, hole]), body, answer: [num(values[hole])] };
    },
  },
  {
    id: 'w4-kerekites', grade: 4, group: G_NUM, title: 'Kerekítés',
    gen: (rng) => {
      const [place, unit] = pick(rng, [['tízesre', 10], ['százasra', 100], ['ezresre', 1000]] as const);
      let n = ri(rng, 1001, 9999);
      if (n % unit === 0) n += ri(rng, 1, unit - 1);
      if (n > 9999) n -= unit;
      return { key: textKey([n, unit]), body: [`${num(n)} ≈ `, blank(2.8), ` (${place})`], answer: [num(Math.round(n / unit) * unit)] };
    },
  },
  {
    id: 'w4-szomszed', grade: 4, group: G_NUM, title: 'Számszomszédok',
    gen: (rng) => {
      const [name, unit] = pick(rng, [['Tízes', 10], ['Százas', 100], ['Ezres', 1000]] as const);
      let n = ri(rng, 1001, 9989);
      if (n % unit === 0) n += 1;
      const lo = Math.floor(n / unit) * unit;
      return {
        key: textKey([unit, n]),
        body: [`${name} szomszédok: `, blank(2.4), ` < ${num(n)} < `, blank(2.4)],
        answer: [`${num(lo)} < ${num(n)} < ${num(lo + unit)}`],
      };
    },
  },
  {
    id: 'w4-relacio', grade: 4, group: G_NUM, title: 'Összehasonlítás', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      if (rng() < 0.55) {
        const d = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
        const a = Number(d.join(''));
        const i = ri(rng, 0, 2);
        const e = [...d];
        [e[i], e[i + 1]] = [e[i + 1], e[i]];
        const b = Number(e.join(''));
        return relation(num(a), a, num(b), b);
      }
      const a = ri(rng, 1, 8) * 1000;
      const b = ri(rng, 1, 9) * 100 + ri(rng, 0, 9);
      const c = a + b + pick(rng, [-100, -10, 0, 0, 10, 100, 1000, -1000, 9]);
      return relation(`${num(a)} + ${num(b)}`, a + b, num(c), c);
    },
  },
  {
    id: 'w4-szamegyenes', grade: 4, group: G_NUM, title: 'Számegyenes', instruction: 'Melyik számot jelöli a betű?',
    gen: (rng) => {
      const step = pick(rng, [1000, 100, 100, 200, 50, 10, 500]);
      const span = step * 10;
      const start = span >= 10000 ? 0 : ri(rng, 0, Math.floor((10000 - span) / span)) * span;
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
        body: ['A = ', blank(2.4), '      B = ', blank(2.4)],
        answer: [`A = ${num(start + ia * step)},   B = ${num(start + ib * step)}`],
      };
    },
  },

  // ─── Összeadás, kivonás ────────────────────────────────────────────────
  {
    id: 'w4-kerek-osszeadas', grade: 4, group: G_ADD, title: 'Kerek számok összeadása, kivonása',
    gen: (rng) => {
      const unit = pick(rng, [10, 100, 100, 1000]);
      const lo = unit === 10 ? 101 : unit === 100 ? 11 : 1;
      const hi = 10000 / unit - 1;
      const a = ri(rng, lo, hi) * unit;
      if (rng() < 0.5) {
        const b = ri(rng, 1, Math.max(1, Math.min(hi, Math.floor((10000 - a) / unit)))) * unit;
        return { key: textKey(['+', a, b]), ...eq(`${num(a)} + ${num(b)}`, a + b) };
      }
      const b = ri(rng, 1, a / unit) * unit;
      return { key: textKey(['-', a, b]), ...eq(`${num(a)} ${MINUS} ${num(b)}`, a - b) };
    },
  },
  {
    id: 'w4-potlas', grade: 4, group: G_ADD, title: 'Hiányzó szám', instruction: 'Melyik szám hiányzik?',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const s = pick(rng, [1000, 2000, 3000, 5000, 6000, 8000, 10000]);
      const c = ri(rng, 1, s / 10 - 1) * 10 + (rng() < 0.3 ? ri(rng, 1, 9) : 0);
      const hole = blank(2.4);
      const forms: [Inline, number][] = [
        [[`${num(c)} + `, hole, ` = ${num(s)}`], s - c],
        [[hole, ` + ${num(c)} = ${num(s)}`], s - c],
        [[hole, ` ${MINUS} ${num(c)} = ${num(s - c)}`], s],
        [[`${num(s)} ${MINUS} `, hole, ` = ${num(c)}`], s - c],
      ];
      const [body, answer] = forms[form];
      return { key: textKey([form, s, c]), body, answer: [num(answer)] };
    },
  },
  {
    id: 'w4-becsles', grade: 4, group: G_ADD, title: 'Becslés kerek ezresekkel', instruction: 'Kerekíts ezresre, és számolj!',
    gen: (rng) => {
      const make = () => {
        let n = ri(rng, 1001, 8999);
        if (n % 1000 === 500) n += 1;
        return n;
      };
      const r = (n: number) => Math.round(n / 1000) * 1000;
      let a = make();
      let b = make();
      if (rng() < 0.5) {
        while (r(a) + r(b) > 10000) b = make();
        return { key: textKey(['+', a, b]), body: [`${num(a)} + ${num(b)} ≈ `, blank(2.4)], answer: [`${num(r(a))} + ${num(r(b))} = ${num(r(a) + r(b))}`] };
      }
      while (r(a) <= r(b)) {
        a = make();
        b = make();
      }
      return { key: textKey(['-', a, b]), body: [`${num(a)} ${MINUS} ${num(b)} ≈ `, blank(2.4)], answer: [`${num(r(a))} ${MINUS} ${num(r(b))} = ${num(r(a) - r(b))}`] };
    },
  },

  // ─── Szorzás, osztás ───────────────────────────────────────────────────
  {
    id: 'w4-kerek-szorzas', grade: 4, group: G_MUL, title: 'Kerek számok szorzása, osztása',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const a = ri(rng, 2, 9);
      const b = ri(rng, 2, 9);
      const forms: [string, number][] = [
        [`${a * 10} · ${b * 10}`, a * b * 100],
        [`${a * 100} · ${b}`, a * b * 100],
        [`${num(a * b * 100)} : ${a}`, b * 100],
        [`${num(a * b * 100)} : ${b * 10}`, a * 10],
      ];
      const [expr, answer] = forms[form];
      return { key: expr, ...eq(expr, answer) };
    },
  },
  {
    id: 'w4-ketjegyu', grade: 4, group: G_MUL, title: 'Kétjegyű szorzása egyjegyűvel',
    gen: (rng) => {
      const a = ri(rng, 12, 99);
      const b = ri(rng, 2, 9);
      return { key: textKey([a, b]), ...eq(`${a} · ${b}`, a * b) };
    },
  },
  {
    id: 'w4-ketjegyu-szorzo', grade: 4, group: G_MUL, title: 'Szorzás kerek tízessel',
    gen: (rng) => {
      const b = ri(rng, 2, 9) * 10;
      const a = ri(rng, 11, Math.min(99, Math.floor(5000 / b)));
      return { key: textKey([a, b]), ...eq(rng() < 0.5 ? `${a} · ${b}` : `${b} · ${a}`, a * b) };
    },
  },
  {
    id: 'w4-maradekos', grade: 4, group: G_MUL, title: 'Maradékos osztás',
    gen: (rng) => {
      const d = ri(rng, 2, 9);
      const q = ri(rng, 11, 60);
      const r = ri(rng, 1, d - 1);
      const n = d * q + r;
      return { key: textKey([n, d]), body: [`${n} : ${d} = `, blank(1.8), ', maradék: ', blank(1.4)], answer: [`${q}, maradék: ${r}`] };
    },
  },
  {
    id: 'w4-sorrend', grade: 4, group: G_MUL, title: 'Műveletek sorrendje',
    gen: (rng) => {
      const form = ri(rng, 0, 5);
      const a = ri(rng, 2, 9);
      const t = ri(rng, 2, 9) * 10;
      const h = ri(rng, 1, 9) * 100;
      const forms: [string, number][] = [
        [`${h} + ${t} · ${a}`, h + t * a],
        [`${num(h + t * a)} ${MINUS} ${t} · ${a}`, h],
        [`(${h} + ${t}) · ${a}`, (h + t) * a],
        [`(${num(a * h)} + ${a * t}) : ${a}`, h + t],
        [`${a} · (${h} ${MINUS} ${t})`, a * (h - t)],
        [`${num(a * h)} : ${a} ${MINUS} ${t}`, h - t],
      ];
      const [expr, answer] = forms[form];
      return { key: expr, ...eq(expr, answer) };
    },
  },
  {
    id: 'w4-oszthatosag', grade: 4, group: G_MUL, title: 'Oszthatóság 2-vel, 5-tel, 10-zel',
    gen: (rng) => {
      const d = pick(rng, [2, 5, 10]);
      const make = (yes: boolean) => {
        for (;;) {
          const n = ri(rng, 100, 9999);
          if ((n % d === 0) === yes) return n;
        }
      };
      const k = ri(rng, 1, 3);
      const list = shuffle(rng, [...Array.from({ length: k }, () => make(true)), ...Array.from({ length: 4 - k }, () => make(false))]);
      const good = list.filter((n) => n % d === 0);
      return {
        key: textKey([d, ...list]),
        body: [`Melyik osztható ${d}-${SUFFIX[d]}? ${list.map(num).join(', ')}`],
        answer: [good.map(num).join(', ')],
      };
    },
  },
  {
    id: 'w4-kovetkeztetes', grade: 4, group: G_MUL, title: 'Következtetés', instruction: 'Mennyibe kerül?',
    gen: (rng) => {
      const item = pick(rng, ITEMS);
      const u = ri(rng, 2, 60) * 5;
      const a = ri(rng, 2, 9);
      let b = ri(rng, 2, 9);
      if (a === b) b = b === 9 ? 2 : b + 1;
      const form = ri(rng, 0, 2);
      const forms: [string, number, number][] = [
        [`${a} ${item} ára ${num(a * u)} Ft. 1 ${item} ára: `, u, a],
        [`1 ${item} ára ${u} Ft. ${b} ${item} ára: `, b * u, b],
        [`${a} ${item} ára ${num(a * u)} Ft. ${b} ${item} ára: `, b * u, b],
      ];
      const [text, answer] = forms[form];
      return { key: textKey([form, item, u, a, b]), body: [text, blank(2.2), ' Ft'], answer: [`${num(answer)} Ft`] };
    },
  },

  // ─── Törtek ────────────────────────────────────────────────────────────
  {
    id: 'w4-tort-resz', grade: 4, group: G_FRAC, title: 'Mennyiség törtrésze',
    gen: (rng) => {
      const q = pick(rng, [2, 3, 4, 5, 6, 8, 10]);
      let p = ri(rng, 1, q - 1);
      while (gcd(p, q) !== 1) p = ri(rng, 1, q - 1);
      const ks = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 50, 100].filter((k) => q * k <= 1000);
      const k = pick(rng, ks);
      const n = q * k;
      return { key: textKey([p, q, n]), body: [`${n}-${nakNek(n)} ${p === 1 || p === 5 ? 'az' : 'a'} `, frac(p, q), ' része: ', blank(2)], answer: [num(p * k)] };
    },
  },
  {
    id: 'w4-tort-relacio', grade: 4, group: G_FRAC, title: 'Törtek összehasonlítása', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const d = ri(rng, 3, 12);
        const a = ri(rng, 1, d + 3);
        let b = ri(rng, 1, d + 3);
        if (a === b) b += 1;
        return fracRelation(a, d, b, d);
      }
      if (form === 1) {
        const n = ri(rng, 1, 5);
        const [d1, d2] = shuffle(rng, [2, 3, 4, 5, 6, 8, 10, 12].filter((d) => d > n)).slice(0, 2);
        return fracRelation(n, d1, n, d2);
      }
      const k = ri(rng, 2, 5);
      const d = pick(rng, [2, 3, 4, 5]);
      const n = ri(rng, 1, d - 1);
      const m = n * k + pick(rng, [-1, 0, 0, 1]);
      return rng() < 0.5 ? fracRelation(n, d, Math.max(1, m), d * k) : fracRelation(Math.max(1, m), d * k, n, d);
    },
  },
  {
    id: 'w4-tort-egesz', grade: 4, group: G_FRAC, title: 'Egészek és törtek', instruction: 'Pótold, vagy tedd ki a jelet!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const d = ri(rng, 2, 10);
      if (form === 0) return { key: textKey([form, d]), body: ['1 = ', fracBoxTop(d)], answer: [num(d)] };
      if (form === 1) {
        const w = ri(rng, 2, 5);
        return { key: textKey([form, w, d]), body: [`${w} = `, fracBoxTop(d)], answer: [num(w * d)] };
      }
      if (form === 2) {
        const w = ri(rng, 1, 6);
        return { key: textKey([form, w, d]), ...eq([frac(w * d, d)], w, 1.6) };
      }
      const n = ri(rng, Math.max(1, d - 3), d + 3);
      return {
        key: textKey([form, n, d]),
        body: [frac(n, d), ' ', BOX, ' 1'],
        answer: [frac(n, d), ` ${n < d ? '<' : n > d ? '>' : '='} 1`],
      };
    },
  },
  {
    id: 'w4-tort-mertek', grade: 4, group: G_FRAC, title: 'Törtrész mértékegységgel', instruction: 'Váltsd át!',
    gen: (rng) => {
      const [big, small, f] = pick(rng, FRAC_UNITS);
      const qs = [2, 3, 4, 5, 10].filter((q) => f % q === 0);
      const q = pick(rng, qs);
      let p = ri(rng, 1, q - 1);
      while (gcd(p, q) !== 1) p = ri(rng, 1, q - 1);
      return {
        key: textKey([p, q, big, small]),
        body: [frac(p, q), ` ${big} = `, blank(2), ` ${small}`],
        answer: [`${num((f * p) / q)} ${small}`],
      };
    },
  },

  // ─── Negatív számok ────────────────────────────────────────────────────
  {
    id: 'w4-neg-relacio', grade: 4, group: G_NEG, title: 'Negatív számok összehasonlítása', instruction: 'Tedd ki a jelet: <, > vagy =',
    gen: (rng) => {
      const a = -ri(rng, 1, 50);
      let b = rng() < 0.6 ? -ri(rng, 1, 50) : ri(rng, 0, 30);
      if (a === b) b -= 1;
      return rng() < 0.5 ? relation(num(a), a, num(b), b) : relation(num(b), b, num(a), a);
    },
  },
  {
    id: 'w4-homerseklet', grade: 4, group: G_NEG, title: 'Hőmérséklet-változás',
    gen: (rng) => {
      const t0 = ri(rng, -15, 12);
      const d = ri(rng, 3, 18);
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
    id: 'w4-neg-szamegyenes', grade: 4, group: G_NEG, title: 'Számegyenes leolvasása', instruction: 'Melyik számot jelöli a betű?',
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
    id: 'w4-ellentett', grade: 4, group: G_NEG, title: 'Ellentett, szomszédok',
    gen: (rng) => {
      const a = ri(rng, 1, 99) * (rng() < 0.6 ? -1 : 1);
      if (rng() < 0.5) return { key: textKey(['e', a]), body: [`${num(a)} ellentettje: `, blank(1.8)], answer: [num(-a)] };
      const n = -Math.abs(a);
      return {
        key: textKey(['s', n]),
        body: ['Szomszédai: ', blank(1.8), ` < ${num(n)} < `, blank(1.8)],
        answer: [`${num(n - 1)} < ${num(n)} < ${num(n + 1)}`],
      };
    },
  },

  // ─── Mérések ───────────────────────────────────────────────────────────
  {
    id: 'w4-hossz', grade: 4, group: G_MEAS, title: 'Hosszúság', instruction: 'Váltsd át!',
    gen: (rng) => conversion4(rng, [['km', 'm', 1000], ['m', 'dm', 10], ['m', 'cm', 100], ['m', 'mm', 1000], ['dm', 'cm', 10], ['cm', 'mm', 10]]),
  },
  {
    id: 'w4-tomeg-urtartalom', grade: 4, group: G_MEAS, title: 'Tömeg, űrtartalom', instruction: 'Váltsd át!',
    gen: (rng) => conversion4(rng, [
      ['t', 'kg', 1000], ['kg', 'dkg', 100], ['kg', 'g', 1000], ['dkg', 'g', 10],
      ['hl', 'l', 100], ['l', 'dl', 10], ['l', 'cl', 100], ['l', 'ml', 1000], ['dl', 'cl', 10],
    ]),
  },
  {
    id: 'w4-ido', grade: 4, group: G_MEAS, title: 'Idő', instruction: 'Váltsd át!',
    gen: (rng) => conversion4(rng, [['óra', 'perc', 60], ['perc', 'másodperc', 60], ['nap', 'óra', 24], ['hét', 'nap', 7], ['év', 'hónap', 12]]),
  },
  {
    id: 'w4-ora', grade: 4, group: G_MEAS, title: 'Hány óra van?',
    gen: (rng) => {
      const h = ri(rng, 1, 12);
      const m = ri(rng, 0, 59);
      return { key: textKey([h, m]), figure: { kind: 'clock', h, m }, body: [blank(1.6), ' óra ', blank(1.6), ' perc'], answer: [timeText(h, m)] };
    },
  },
  {
    id: 'w4-ora-mulva', grade: 4, group: G_MEAS, title: 'Mennyi lesz az idő?', instruction: 'Mit mutat majd az óra?',
    gen: (rng) => {
      const h = ri(rng, 1, 12);
      const m = ri(rng, 0, 11) * 5;
      const d = pick(rng, [10, 15, 20, 25, 30, 35, 40, 45, 50, 70, 75, 90]);
      const later = rng() < 0.65;
      const [h2, m2] = shiftClock(h, m, later ? d : -d);
      const dText = d >= 60 ? `${Math.floor(d / 60)} óra ${d % 60} perc` : `${d} perc`;
      return {
        key: textKey([h, m, d, later ? 1 : 0]), figure: { kind: 'clock', h, m },
        body: [later ? `${dText} múlva: ` : `${dText} ezelőtt: `, blank(3.2)],
        answer: [timeText(h2, m2)],
      };
    },
  },

  // ─── Kerület, terület ──────────────────────────────────────────────────
  {
    id: 'w4-kerulet', grade: 4, group: G_GEO, title: 'Téglalap, négyzet kerülete',
    gen: (rng) => {
      const square = rng() < 0.3;
      const b = ri(rng, 3, 25);
      const a = square ? b : b + ri(rng, 2, 20);
      const u = pick(rng, ['cm', 'cm', 'dm', 'm', 'mm']);
      return {
        key: textKey([a, b, u]),
        figure: { kind: 'rect', a, b, la: [`${a} ${u}`], lb: square ? [] : [`${b} ${u}`] },
        body: [square ? 'Négyzet: K = ' : 'K = ', blank(2.2), ` ${u}`],
        answer: [`K = ${2 * (a + b)} ${u}`],
      };
    },
  },
  {
    id: 'w4-kerulet-haromszog', grade: 4, group: G_GEO, title: 'Háromszög kerülete',
    gen: (rng) => {
      let a = 0;
      let b = 0;
      let c = 0;
      do {
        c = ri(rng, 5, 12);
        a = ri(rng, 3, 12);
        b = ri(rng, 3, 12);
      } while (a + b <= c + 1 || a + c <= b + 1 || b + c <= a + 1);
      // A = (0, 0), B = (c, 0), C a két oldalhosszból: |AC| = b, |BC| = a.
      const x = (b * b + c * c - a * a) / (2 * c);
      const y = Math.sqrt(b * b - x * x);
      const u = pick(rng, ['cm', 'cm', 'dm', 'm']);
      const figure: PolygonFigure = {
        kind: 'polygon', pts: [[0, 0], [c, 0], [x, y]],
        sides: [{ i: 0, text: [`${c} ${u}`] }, { i: 1, text: [`${a} ${u}`] }, { i: 2, text: [`${b} ${u}`] }],
      };
      return { key: textKey([a, b, c, u]), figure, body: ['K = ', blank(2.2), ` ${u}`], answer: [`K = ${a + b + c} ${u}`] };
    },
  },
  {
    id: 'w4-terulet-racs', grade: 4, group: G_GEO, title: 'Terület négyzetrácson', instruction: 'Hány kis négyzetből áll?',
    gen: (rng) => {
      const w = ri(rng, 3, 7);
      const h = ri(rng, 2, 4);
      const notch = rng() < 0.7;
      const nw = notch ? ri(rng, 1, w - 1) : 0;
      const nh = notch ? ri(rng, 1, h - 1) : 0;
      const x0 = ri(rng, 0, 7 - w);
      const y0 = ri(rng, 0, 5 - h);
      const pts: [number, number][] = notch
        ? [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h - nh], [x0 + w - nw, y0 + h - nh], [x0 + w - nw, y0 + h], [x0, y0 + h]]
        : [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
      return {
        key: textKey([w, h, nw, nh]),
        figure: { kind: 'grid', cols: 7, rows: 5, shapes: [pts] },
        body: ['T = ', blank(1.8), ' kis négyzet'],
        answer: [`${w * h - nw * nh} kis négyzet`],
      };
    },
  },
  {
    id: 'w4-hianyzo-oldal', grade: 4, group: G_GEO, title: 'Hiányzó oldal', instruction: 'Mekkora a hiányzó oldal?',
    gen: (rng) => {
      const a = ri(rng, 3, 25);
      const b = ri(rng, 2, 20);
      const u = pick(rng, ['cm', 'dm', 'm']);
      if (rng() < 0.4) {
        return { key: textKey(['n', a, u]), body: [`Négyzet: K = ${4 * a} ${u}, oldala: `, blank(1.8), ` ${u}`], answer: [`${a} ${u}`] };
      }
      return {
        key: textKey(['t', a, b, u]),
        body: [`Téglalap: K = ${2 * (a + b)} ${u}, egyik oldala ${a} ${u}, másik: `, blank(1.6)],
        answer: [`${b} ${u}`],
      };
    },
  },
];
