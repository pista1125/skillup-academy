/**
 * 2. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * Számkör: 100. Szorzás, osztás a kisegyszeregyen belül, római számok 20-ig,
 * mérések (m, dm, cm; kg, dkg; l, dl, cl; óra, perc), síkidomok.
 */
import type { Inline } from '@/lib/vectorPdf/types';
import type { Figure, Rng, Task, TaskType } from './types';
import { MINUS, blank, nakNek, num, pick, ri } from './util';
import { randomShape, relation, shapeFigure } from './grade1';

const eq = (expr: string, answer: number, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [expr, ' = ', blank(w)],
  answer: [num(answer)],
});

const textKey = (parts: (string | number)[]) => parts.join('|');

/** Római szám 1–100 között (2. osztályban 20-ig használjuk). */
export function roman(n: number): string {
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

/** Óraleolvasás a magyar szóhasználattal (negyed, fél, háromnegyed). */
export function clockText(h: number, m: number): string {
  const next = (h % 12) + 1;
  const digital = `${h}:${String(m).padStart(2, '0')}`;
  if (m === 0) return `${h} óra (${digital})`;
  const word = m === 15 ? 'negyed' : m === 30 ? 'fél' : 'háromnegyed';
  return `${word} ${next} (${digital})`;
}

/** Háromszög a megadott oldalakból: a = BC, b = CA, c = AB (a rajz hű). */
export function triangleFromSides(a: number, b: number, c: number): [number, number][] {
  const x = (b * b + c * c - a * a) / (2 * c);
  const y = Math.sqrt(Math.max(0, b * b - x * x));
  return [[0, 0], [c, 0], [x, y]];
}

/** Névelő a szám kiejtett alakja szerint (az egy, az öt, az ötven…). */
const article = (n: number) => (n === 1 || n === 5 || (n >= 50 && n <= 59) ? 'az' : 'a');

const SMALL_SHAPES = ['háromszög', 'négyzet', 'téglalap', 'négyszög', 'ötszög', 'hatszög'] as const;

const G_100 = 'Számok 100-ig';
const G_ADD = 'Összeadás, kivonás 100-ig';
const G_MUL = 'Szorzás';
const G_DIV = 'Osztás';
const G_ROM = 'Római számok';
const G_MEAS = 'Mérések';
const G_GEO = 'Geometria';

const TENS_WORDS: Record<number, string> = { 2: 'kétszerese', 3: 'háromszorosa', 4: 'négyszerese', 5: 'ötszöröse', 10: 'tízszerese' };
const PART_WORDS: Record<number, string> = { 2: 'fele', 3: 'harmada', 4: 'negyede', 5: 'ötöde', 10: 'tizede' };

export const GRADE2: TaskType[] = [
  // ─── Számok 100-ig ─────────────────────────────────────────────────────
  {
    id: 'w2-tizes-egyes', grade: 2, group: G_100, title: 'Tízesek, egyesek',
    gen: (rng) => {
      const t = ri(rng, 1, 9);
      const e = ri(rng, 0, 9);
      const n = 10 * t + e;
      const form = ri(rng, 0, 2);
      if (form === 0) return { key: textKey(['b', n]), body: [`${n} = `, blank(1.6), ' tízes ', blank(1.6), ' egyes'], answer: [`${t} tízes ${e} egyes`] };
      if (form === 1) return { key: textKey(['o', n]), body: [`${t} tízes ${e} egyes = `, blank(2)], answer: [num(n)] };
      return { key: textKey(['p', n]), ...eq(`${10 * t} + ${e}`, n) };
    },
  },
  {
    id: 'w2-tizes-szomszed', grade: 2, group: G_100, title: 'Szomszédos tízesek', instruction: 'Melyik két tízes közé esik?',
    gen: (rng) => {
      let n = ri(rng, 1, 99);
      if (n % 10 === 0) n += ri(rng, 1, 9);
      const lo = Math.floor(n / 10) * 10;
      return { key: textKey([n]), body: [blank(2), ` < ${n} < `, blank(2)], answer: [`${lo} < ${n} < ${lo + 10}`] };
    },
  },
  {
    id: 'w2-szomszedok', grade: 2, group: G_100, title: 'Számszomszédok', instruction: 'Írd be a szomszédokat!',
    gen: (rng) => {
      const n = ri(rng, 11, 99);
      return { key: textKey([n]), body: [blank(2), `   ${n}   `, blank(2)], answer: [`${n - 1}   ${n}   ${n + 1}`] };
    },
  },
  {
    id: 'w2-relacio', grade: 2, group: G_100, title: 'Hasonlítsd össze!', instruction: 'Tedd ki a jelet: <, >, =',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        const a = ri(rng, 10, 99);
        const swap = 10 * (a % 10) + Math.floor(a / 10);
        const b = rng() < 0.5 && a % 10 !== 0 ? swap : ri(rng, 10, 99);
        return relation(String(a), a, String(b), b);
      }
      if (form === 1) {
        const a = ri(rng, 15, 80);
        const b = ri(rng, 3, 99 - a);
        const s = a + b;
        const c = Math.min(100, s + ri(rng, -3, 3));
        return relation(`${a} + ${b}`, s, String(c), c);
      }
      const a = ri(rng, 2, 9);
      const b = ri(rng, 2, 9);
      const c = ri(rng, 2, 9);
      const d = ri(rng, 2, 9);
      return relation(`${a} · ${b}`, a * b, `${c} · ${d}`, c * d);
    },
  },
  {
    id: 'w2-szamegyenes', grade: 2, group: G_100, title: 'Számegyenes', instruction: 'Melyik szám ez?',
    gen: (rng) => {
      if (rng() < 0.5) {
        const start = ri(rng, 0, 8) * 10;
        let ia = ri(rng, 1, 9);
        let ib = ri(rng, 11, 19);
        if (ia === 5) ia = 6;
        if (ib === 15) ib = 14;
        const figure: Figure = {
          kind: 'numberline', n: 20, major: 5,
          labels: [0, 10, 20].map((i) => ({ i, text: [num(start + i)] })),
          points: [{ i: ia, name: 'A' }, { i: ib, name: 'B' }],
        };
        return { key: textKey(['1', start, ia, ib]), figure, body: ['A = ', blank(2), '     B = ', blank(2)], answer: [`A = ${start + ia},   B = ${start + ib}`] };
      }
      let ia = ri(rng, 1, 9);
      let ib = ri(rng, 11, 19);
      if (ia === 5) ia = 3;
      if (ib === 15) ib = 17;
      const figure: Figure = {
        kind: 'numberline', n: 20, major: 2,
        labels: [0, 10, 20].map((i) => ({ i, text: [num(5 * i)] })),
        points: [{ i: ia, name: 'A' }, { i: ib, name: 'B' }],
      };
      return { key: textKey(['5', ia, ib]), figure, body: ['A = ', blank(2), '     B = ', blank(2)], answer: [`A = ${5 * ia},   B = ${5 * ib}`] };
    },
  },
  {
    id: 'w2-sorozat', grade: 2, group: G_100, title: 'Folytasd a sort!',
    gen: (rng) => {
      const step = pick(rng, [2, 3, 4, 5, 10, 10, 11]);
      const up = rng() < 0.6;
      const start = up ? ri(rng, 0, 100 - 4 * step) : ri(rng, 4 * step, 100);
      const seq = [0, 1, 2, 3, 4].map((i) => start + (up ? i : -i) * step);
      return {
        key: textKey([start, step, up ? 1 : 0]),
        body: [`${seq.slice(0, 3).join(', ')}, `, blank(2), ', ', blank(2)],
        answer: [seq.join(', ')],
      };
    },
  },

  // ─── Összeadás, kivonás 100-ig ─────────────────────────────────────────
  {
    id: 'w2-kerek-tizesek', grade: 2, group: G_ADD, title: 'Kerek tízesek',
    gen: (rng) => {
      const a = ri(rng, 1, 9);
      if (rng() < 0.5) {
        const b = ri(rng, 1, 10 - a);
        return { key: textKey(['+', a, b]), ...eq(`${10 * a} + ${10 * b}`, 10 * (a + b)) };
      }
      const big = ri(rng, 2, 10);
      const b = ri(rng, 1, big - 1);
      return { key: textKey(['-', big, b]), ...eq(`${10 * big} ${MINUS} ${10 * b}`, 10 * (big - b)) };
    },
  },
  {
    id: 'w2-osszeadas', grade: 2, group: G_ADD, title: 'Összeadás tízesátlépés nélkül',
    gen: (rng) => {
      const a = ri(rng, 11, 88);
      const e = ri(rng, 0, 9 - (a % 10));
      const t = rng() < 0.3 ? 0 : ri(rng, 1, 9 - Math.floor(a / 10));
      const b = 10 * t + e;
      if (b === 0) return { key: textKey([a, 10]), ...eq(`${a} + 10`, a + 10) };
      return { key: textKey([a, b]), ...eq(`${a} + ${b}`, a + b) };
    },
  },
  {
    id: 'w2-kivonas', grade: 2, group: G_ADD, title: 'Kivonás tízesátlépés nélkül',
    gen: (rng) => {
      const a = ri(rng, 21, 99);
      const e = ri(rng, 0, a % 10);
      const t = rng() < 0.3 ? 0 : ri(rng, 1, Math.floor(a / 10) - 1);
      const b = 10 * t + e || 10;
      return { key: textKey([a, b]), ...eq(`${a} ${MINUS} ${b}`, a - b) };
    },
  },
  {
    id: 'w2-atlepes', grade: 2, group: G_ADD, title: 'Tízesátlépéssel',
    gen: (rng) => {
      if (rng() < 0.5) {
        const a = ri(rng, 12, 89);
        if (a % 10 === 0) return { key: textKey(['+', a, 7]), ...eq(`${a + 1} + 9`, a + 10) };
        const e = ri(rng, 10 - (a % 10), 9);
        const t = ri(rng, 0, Math.max(0, Math.floor((99 - a - e) / 10)));
        const b = 10 * t + e;
        return { key: textKey(['+', a, b]), ...eq(`${a} + ${b}`, a + b) };
      }
      let a = ri(rng, 21, 98);
      if (a % 10 === 9) a -= 1;
      const e = ri(rng, (a % 10) + 1, 9);
      const t = ri(rng, 0, Math.floor(a / 10) - 1);
      const b = 10 * t + e;
      return { key: textKey(['-', a, b]), ...eq(`${a} ${MINUS} ${b}`, a - b) };
    },
  },
  {
    id: 'w2-potlas', grade: 2, group: G_ADD, title: 'Hiányzó szám', instruction: 'Pótold!',
    gen: (rng) => {
      const form = ri(rng, 0, 3);
      const hole = blank(2);
      if (form === 0) {
        const a = ri(rng, 11, 89);
        const target = Math.min(100, (Math.floor(a / 10) + ri(rng, 1, 3)) * 10);
        return { key: textKey([form, a, target]), body: [`${a} + `, hole, ` = ${target}`], answer: [num(target - a)] };
      }
      const a = ri(rng, 12, 60);
      const b = ri(rng, 5, 99 - a);
      if (form === 1) return { key: textKey([form, a, b]), body: [`${a} + `, hole, ` = ${a + b}`], answer: [num(b)] };
      if (form === 2) return { key: textKey([form, a, b]), body: [hole, ` ${MINUS} ${b} = ${a}`], answer: [num(a + b)] };
      return { key: textKey([form, a, b]), body: [`${a + b} ${MINUS} `, hole, ` = ${a}`], answer: [num(b)] };
    },
  },
  {
    id: 'w2-harom-tag', grade: 2, group: G_ADD, title: 'Számolj ügyesen!', instruction: 'Keresd a kerek tízest!',
    gen: (rng) => {
      const a = ri(rng, 11, 49);
      const c = 10 - (a % 10 || 10);
      const pair = c === 0 ? 10 : c;
      const b = ri(rng, 3, Math.max(3, 99 - a - pair));
      if (a + b + pair > 100) return { key: textKey(['x', a]), ...eq(`${a} + ${pair}`, a + pair) };
      return { key: textKey([a, b, pair]), ...eq(`${a} + ${b} + ${pair}`, a + b + pair) };
    },
  },

  // ─── Szorzás ───────────────────────────────────────────────────────────
  {
    id: 'w2-szorzotabla', grade: 2, group: G_MUL, title: 'Kisegyszeregy',
    gen: (rng) => {
      const a = ri(rng, 1, 10);
      const b = ri(rng, 2, 10);
      return { key: textKey([a, b]), ...eq(`${a} · ${b}`, a * b) };
    },
  },
  {
    id: 'w2-pottyok', grade: 2, group: G_MUL, title: 'Szorzás pöttyökről', instruction: 'Írd fel szorzással!',
    gen: (rng) => {
      const rows = ri(rng, 2, 5);
      const cols = ri(rng, 2, 10);
      const figure: Figure = { kind: 'dots', rows, cols, split: 5 };
      return {
        key: textKey([rows, cols]), figure,
        body: [blank(1.6), ' · ', blank(1.6), ' = ', blank(2)],
        answer: [`${rows} · ${cols} = ${rows * cols}`],
      };
    },
  },
  {
    id: 'w2-ismetelt', grade: 2, group: G_MUL, title: 'Összeadásból szorzás', instruction: 'Írd fel szorzással!',
    gen: (rng) => {
      const k = ri(rng, 2, 5);
      const a = ri(rng, 2, 10);
      return {
        key: textKey([k, a]),
        body: [`${Array(k).fill(a).join(' + ')} = `, blank(1.6), ' · ', blank(1.6), ' = ', blank(2)],
        answer: [`${k} · ${a} = ${k * a}`],
      };
    },
  },
  {
    id: 'w2-szorzas-hianyzo', grade: 2, group: G_MUL, title: 'Hiányzó tényező', instruction: 'Pótold!',
    gen: (rng) => {
      const a = ri(rng, 2, 10);
      const b = ri(rng, 2, 10);
      const first = rng() < 0.5;
      const body: Inline = first ? [blank(2), ` · ${b} = ${a * b}`] : [`${a} · `, blank(2), ` = ${a * b}`];
      return { key: textKey([a, b, first ? 1 : 0]), body, answer: [num(first ? a : b)] };
    },
  },
  {
    id: 'w2-tobbszoros', grade: 2, group: G_MUL, title: 'Kétszerese, háromszorosa',
    gen: (rng) => {
      const k = pick(rng, [2, 2, 3, 4, 5, 10]);
      const n = ri(rng, 2, 10);
      return { key: textKey([k, n]), body: [`${n} ${TENS_WORDS[k]}: `, blank(2)], answer: [num(k * n)] };
    },
  },

  // ─── Osztás ────────────────────────────────────────────────────────────
  {
    id: 'w2-osztas', grade: 2, group: G_DIV, title: 'Osztás a szorzótáblából',
    gen: (rng) => {
      const a = ri(rng, 2, 10);
      const b = ri(rng, 1, 10);
      return { key: textKey([a, b]), ...eq(`${a * b} : ${a}`, b) };
    },
  },
  {
    id: 'w2-osztas-hianyzo', grade: 2, group: G_DIV, title: 'Hiányzó szám osztásban', instruction: 'Pótold!',
    gen: (rng) => {
      const a = ri(rng, 2, 10);
      const b = ri(rng, 2, 10);
      const form = ri(rng, 0, 1);
      const body: Inline = form === 0 ? [`${a * b} : `, blank(2), ` = ${b}`] : [blank(2), ` : ${a} = ${b}`];
      return { key: textKey([a, b, form]), body, answer: [num(form === 0 ? a : a * b)] };
    },
  },
  {
    id: 'w2-reszek', grade: 2, group: G_DIV, title: 'Fele, harmada, negyede',
    gen: (rng) => {
      const k = pick(rng, [2, 2, 3, 4, 5, 10]);
      const n = ri(rng, 1, 10);
      return { key: textKey([k, n]), body: [`${k * n} ${PART_WORDS[k]}: `, blank(2)], answer: [num(n)] };
    },
  },
  {
    id: 'w2-bennfoglalas', grade: 2, group: G_DIV, title: 'Bennfoglalás',
    gen: (rng) => {
      const a = ri(rng, 2, 10);
      const b = ri(rng, 2, 10);
      const ban = nakNek(a * b) === 'nak' ? 'ban' : 'ben';
      return {
        key: textKey([a, b]),
        body: [`Hányszor van meg ${article(a)} ${a} ${article(a * b)} ${a * b}-${ban}? `, blank(1.6)],
        answer: [num(b)],
      };
    },
  },

  // ─── Római számok ──────────────────────────────────────────────────────
  {
    id: 'w2-romai-olvas', grade: 2, group: G_ROM, title: 'Római számok olvasása', instruction: 'Írd le arab számmal!',
    gen: (rng) => {
      const n = ri(rng, 1, 20);
      return { key: textKey([n]), body: [`${roman(n)} = `, blank(2)], answer: [num(n)] };
    },
  },
  {
    id: 'w2-romai-ir', grade: 2, group: G_ROM, title: 'Római számok írása', instruction: 'Írd le római számmal!',
    gen: (rng) => {
      const n = ri(rng, 1, 20);
      return { key: textKey([n]), body: [`${n} = `, blank(3)], answer: [roman(n)] };
    },
  },
  {
    id: 'w2-romai-muvelet', grade: 2, group: G_ROM, title: 'Számolj római számokkal!',
    gen: (rng) => {
      const a = ri(rng, 2, 18);
      if (rng() < 0.55) {
        const b = ri(rng, 1, 20 - a);
        return { key: textKey(['+', a, b]), body: [`${roman(a)} + ${roman(b)} = `, blank(3)], answer: [`${roman(a + b)} (${a + b})`] };
      }
      const big = a + 2;
      const b = ri(rng, 1, big - 1);
      return { key: textKey(['-', big, b]), body: [`${roman(big)} ${MINUS} ${roman(b)} = `, blank(3)], answer: [`${roman(big - b)} (${big - b})`] };
    },
  },

  // ─── Mérések ───────────────────────────────────────────────────────────
  {
    id: 'w2-mertek-valtas', grade: 2, group: G_MEAS, title: 'Mértékváltás', instruction: 'Váltsd át!',
    gen: (rng) => {
      const [big, small, f] = pick(rng, [
        ['m', 'dm', 10], ['m', 'cm', 100], ['dm', 'cm', 10], ['kg', 'dkg', 100],
        ['l', 'dl', 10], ['l', 'cl', 100], ['dl', 'cl', 10], ['óra', 'perc', 60],
      ] as const);
      const max = Math.max(1, Math.floor(100 / f));
      const x = ri(rng, 1, Math.min(9, max));
      if (rng() < 0.6) return { key: textKey([x, big, small]), body: [`${x} ${big} = `, blank(2), ` ${small}`], answer: [`${x * f} ${small}`] };
      return { key: textKey([x * f, small, big]), body: [`${x * f} ${small} = `, blank(2), ` ${big}`], answer: [`${x} ${big}`] };
    },
  },
  {
    id: 'w2-mertek-vegyes', grade: 2, group: G_MEAS, title: 'Mennyi együtt?', instruction: 'Váltsd át!',
    gen: (rng) => {
      const [big, small, f] = pick(rng, [['m', 'dm', 10], ['dm', 'cm', 10], ['l', 'dl', 10], ['dl', 'cl', 10], ['óra', 'perc', 60]] as const);
      const r = f === 10 ? ri(rng, 1, 9) : pick(rng, [5, 10, 15, 20, 25, 30, 35]);
      const x = f === 10 ? ri(rng, 1, 9) : 1;
      return { key: textKey([x, big, r, small]), body: [`${x} ${big} ${r} ${small} = `, blank(2), ` ${small}`], answer: [`${x * f + r} ${small}`] };
    },
  },
  {
    id: 'w2-ora', grade: 2, group: G_MEAS, title: 'Hány óra van?',
    gen: (rng) => {
      const h = ri(rng, 1, 12);
      const m = pick(rng, [0, 15, 30, 45]);
      return { key: textKey([h, m]), figure: { kind: 'clock', h, m }, body: [blank(5)], answer: [clockText(h, m)] };
    },
  },
  {
    id: 'w2-penz', grade: 2, group: G_MEAS, title: 'Pénz', instruction: 'Hány forint?',
    gen: (rng) => {
      if (rng() < 0.6) {
        const coins = [5, 10, 20, 50];
        for (;;) {
          const k = ri(rng, 2, 4);
          const picked = Array.from({ length: k }, () => pick(rng, coins)).sort((a, b) => b - a);
          const sum = picked.reduce((a, b) => a + b, 0);
          if (sum > 100) continue;
          return { key: textKey(picked), body: [`${picked.map((c) => `${c} Ft`).join(' + ')} = `, blank(2), ' Ft'], answer: [`${sum} Ft`] };
        }
      }
      const price = ri(rng, 3, 19) * 5;
      const paid = price < 50 && rng() < 0.5 ? 50 : 100;
      return { key: textKey(['v', paid, price]), body: [`${paid} Ft ${MINUS} ${price} Ft = `, blank(2), ' Ft'], answer: [`${paid - price} Ft`] };
    },
  },

  // ─── Geometria ─────────────────────────────────────────────────────────
  {
    id: 'w2-sikidom', grade: 2, group: G_GEO, title: 'Oldalak, csúcsok',
    gen: (rng) => {
      const s = randomShape(rng, SMALL_SHAPES);
      return {
        key: textKey([s.name, s.variant]), figure: shapeFigure(s.pts),
        body: [blank(1.6), ' oldal, ', blank(1.6), ' csúcs'], answer: [`${s.sides} oldal, ${s.sides} csúcs`],
      };
    },
  },
  {
    id: 'w2-korbe', grade: 2, group: G_GEO, title: 'Milyen hosszú körben?', instruction: 'Add össze az oldalakat!',
    gen: (rng) => {
      const form = ri(rng, 0, 2);
      if (form === 0) {
        for (;;) {
          const [a, b, c] = [ri(rng, 3, 12), ri(rng, 3, 12), ri(rng, 4, 12)];
          if (a + b <= c + 1 || a + c <= b + 1 || b + c <= a + 1) continue;
          const pts = triangleFromSides(a, b, c);
          if (pts[2][1] < 0.4 * c) continue;
          const figure: Figure = {
            kind: 'polygon', pts, h: 20,
            sides: [{ i: 0, text: [`${c} cm`] }, { i: 1, text: [`${a} cm`] }, { i: 2, text: [`${b} cm`] }],
          };
          return { key: textKey(['t', a, b, c]), figure, body: [blank(2), ' cm'], answer: [`${a + b + c} cm`] };
        }
      }
      const b = ri(rng, 2, 9);
      const a = form === 1 ? b + ri(rng, 1, 8) : b;
      const figure: Figure = { kind: 'rect', a, b, la: [`${a} cm`], lb: form === 1 ? [`${b} cm`] : [] };
      return { key: textKey([form === 1 ? 'r' : 'n', a, b]), figure, body: [blank(2), ' cm'], answer: [`${2 * (a + b)} cm`] };
    },
  },
];
