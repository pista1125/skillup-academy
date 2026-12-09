/**
 * 1. osztályos feladattípusok – rövid, fejben vagy kevés írással megoldható feladatok.
 *
 * Az elsősök még most tanulnak olvasni: a sorok nagyon rövidek („4 + 3 = ___”),
 * szöveg csak ott van, ahol elkerülhetetlen.
 */
import type { Inline } from '@/lib/vectorPdf/types';
import type { Figure, PolygonFigure, Rng, Task, TaskType } from './types';
import { BOX, MINUS, blank, num, pick, ri, shuffle } from './util';

const eq = (expr: string, answer: number, w?: number): Pick<Task, 'body' | 'answer'> => ({
  body: [expr, ' = ', blank(w)],
  answer: [num(answer)],
});

const textKey = (parts: (string | number)[]) => parts.join('|');

/** Reláció két szám vagy kifejezés között (a kulcsban a teljes kitöltött alak). */
export function relation(left: string, lv: number, right: string, rv: number): Task {
  const sign = lv < rv ? '<' : lv > rv ? '>' : '=';
  return { key: textKey([left, right]), body: [`${left} `, BOX, ` ${right}`], answer: [`${left} ${sign} ${right}`] };
}

/** Hiányzó tagos összeadás/kivonás: a lyuk helye változik. */
function missing(rng: Rng, a: number, b: number, plus: boolean): Task {
  const hole = blank(2);
  const c = plus ? a + b : a - b;
  const op = plus ? '+' : MINUS;
  const form = ri(rng, 0, 1);
  const body: Inline = form === 0 ? [`${a} ${op} `, hole, ` = ${c}`] : [hole, ` ${op} ${b} = ${c}`];
  return { key: textKey([op, a, b, form]), body, answer: [num(form === 0 ? b : a)] };
}

// ─── Síkidomok (a 2. osztály is használja) ────────────────────────────────
export interface Shape {
  name: string;
  sides: number;
  pts: [number, number][];
}

const regular = (n: number, rot: number, rx = 1, ry = 1): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const a = rot + (2 * Math.PI * i) / n;
    return [Math.round(rx * Math.cos(a) * 1000) / 1000, Math.round(ry * Math.sin(a) * 1000) / 1000] as [number, number];
  });

/** Változatos alakú síkidom: a fajtán belül több forma és elforgatás. */
export function randomShape(rng: Rng, kinds: readonly string[]): Shape & { variant: number } {
  const kind = pick(rng, kinds);
  const variant = ri(rng, 0, 3);
  switch (kind) {
    case 'háromszög': {
      const tri: [number, number][][] = [
        [[0, 0], [6, 0], [3, 5]], [[0, 0], [7, 0], [1, 4]], [[0, 0], [5, 0], [0, 4]], [[0, 0], [8, 0], [5, 3]],
      ];
      return { name: kind, sides: 3, pts: tri[variant], variant };
    }
    case 'négyzet':
      return { name: kind, sides: 4, pts: variant < 2 ? [[0, 0], [4, 0], [4, 4], [0, 4]] : [[0, 2], [2, 0], [4, 2], [2, 4]], variant: variant < 2 ? 0 : 1 };
    case 'téglalap': {
      const [w, h] = [[6, 3], [7, 4], [3, 5], [8, 3]][variant];
      return { name: kind, sides: 4, pts: [[0, 0], [w, 0], [w, h], [0, h]], variant };
    }
    case 'ötszög':
      return { name: kind, sides: 5, pts: regular(5, Math.PI / 2 + (variant % 2) * Math.PI / 5), variant: variant % 2 };
    case 'hatszög':
      return { name: kind, sides: 6, pts: regular(6, (variant % 2) * Math.PI / 6), variant: variant % 2 };
    default: { // négyszög (nem téglalap)
      const quad: [number, number][][] = [
        [[0, 0], [7, 0], [6, 4], [1, 4]], [[0, 0], [6, 0], [7, 4], [1, 4]], [[0, 0], [6, 1], [5, 5], [1, 3]], [[0, 2], [3, 0], [6, 2], [3, 5]],
      ];
      return { name: 'négyszög', sides: 4, pts: quad[variant], variant };
    }
  }
}

export const shapeFigure = (pts: [number, number][]): PolygonFigure => ({ kind: 'polygon', pts, h: 18 });

const SHAPES_G1 = ['háromszög', 'négyzet', 'téglalap', 'négyszög', 'ötszög', 'hatszög'] as const;

const DAYS = ['hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap'];

const G_10 = 'Számolás 10-ig';
const G_20 = 'Számolás 20-ig';
const G_NUM = 'Számok 20-ig';
const G_LOGIC = 'Sorozatok, csoportosítás';
const G_MEAS = 'Mérések';
const G_GEO = 'Geometria';

export const GRADE1: TaskType[] = [
  // ─── Számolás 10-ig ────────────────────────────────────────────────────
  {
    id: 'w1-osszeadas-10', grade: 1, group: G_10, title: 'Összeadás 10-ig',
    gen: (rng) => {
      const a = ri(rng, 0, 9);
      const b = ri(rng, a === 0 ? 1 : 0, 10 - a);
      return { key: textKey([a, b]), ...eq(`${a} + ${b}`, a + b) };
    },
  },
  {
    id: 'w1-kivonas-10', grade: 1, group: G_10, title: 'Kivonás 10-ig',
    gen: (rng) => {
      const a = ri(rng, 2, 10);
      const b = ri(rng, 0, a);
      return { key: textKey([a, b]), ...eq(`${a} ${MINUS} ${b}`, a - b) };
    },
  },
  {
    id: 'w1-potlas-10', grade: 1, group: G_10, title: 'Hiányzó szám 10-ig', instruction: 'Pótold!',
    gen: (rng) => {
      if (rng() < 0.6) {
        const a = ri(rng, 1, 8);
        return missing(rng, a, ri(rng, 1, 10 - a), true);
      }
      const a = ri(rng, 3, 10);
      return missing(rng, a, ri(rng, 1, a - 1), false);
    },
  },
  {
    id: 'w1-parok-10', grade: 1, group: G_10, title: 'Párok 10-re', instruction: 'Mennyi kell a 10-hez?',
    gen: (rng) => {
      const a = ri(rng, 0, 10);
      const form = ri(rng, 0, 2);
      const hole = blank(2);
      const forms: Inline[] = [[`${a} + `, hole, ' = 10'], [hole, ` + ${a} = 10`], [`10 ${MINUS} ${a} = `, hole]];
      return { key: textKey([a, form]), body: forms[form], answer: [num(10 - a)] };
    },
  },
  {
    id: 'w1-bontas', grade: 1, group: G_10, title: 'Számok bontása', instruction: 'Bontsd két részre!',
    gen: (rng) => {
      const n = ri(rng, 3, 10);
      const a = ri(rng, 1, n - 1);
      return { key: textKey([n, a]), body: [`${n} = ${a} + `, blank(2)], answer: [num(n - a)] };
    },
  },
  {
    id: 'w1-relacio-10', grade: 1, group: G_10, title: 'Nagyobb, kisebb, egyenlő', instruction: 'Tedd ki a jelet: <, >, =',
    gen: (rng) => {
      const a = ri(rng, 0, 10);
      const b = rng() < 0.15 ? a : ri(rng, 0, 10);
      return relation(String(a), a, String(b), b);
    },
  },
  {
    id: 'w1-pottyok', grade: 1, group: G_10, title: 'Számold meg!', instruction: 'Hány pötty van?',
    gen: (rng) => {
      const rows = ri(rng, 1, 2);
      const cols = ri(rng, rows === 1 ? 3 : 2, 10);
      const figure: Figure = { kind: 'dots', rows, cols, split: 5 };
      return { key: textKey([rows, cols]), figure, body: [blank(2)], answer: [num(rows * cols)] };
    },
  },

  // ─── Számok 20-ig ──────────────────────────────────────────────────────
  {
    id: 'w1-szomszedok', grade: 1, group: G_NUM, title: 'Számszomszédok', instruction: 'Írd be a szomszédokat!',
    gen: (rng) => {
      const n = ri(rng, 1, 19);
      return { key: textKey([n]), body: [blank(2), `   ${n}   `, blank(2)], answer: [`${n - 1}   ${n}   ${n + 1}`] };
    },
  },
  {
    id: 'w1-tizes-egyes', grade: 1, group: G_NUM, title: 'Tízesek, egyesek',
    gen: (rng) => {
      const n = ri(rng, 11, 19);
      const form = ri(rng, 0, 2);
      if (form === 0) return { key: textKey(['b', n]), body: [`${n} = 10 + `, blank(2)], answer: [num(n - 10)] };
      if (form === 1) return { key: textKey(['c', n]), body: [`1 tízes ${n - 10} egyes = `, blank(2)], answer: [num(n)] };
      return { key: textKey(['o', n]), ...eq(`10 + ${n - 10}`, n) };
    },
  },
  {
    id: 'w1-relacio-20', grade: 1, group: G_NUM, title: 'Hasonlítsd össze!', instruction: 'Tedd ki a jelet: <, >, =',
    gen: (rng) => {
      if (rng() < 0.45) {
        const a = ri(rng, 0, 20);
        const b = ri(rng, 0, 20);
        return relation(String(a), a, String(b), b);
      }
      const x = ri(rng, 1, 12);
      const y = ri(rng, 1, 20 - x);
      const s = x + y;
      const b = Math.max(0, Math.min(20, s + ri(rng, -2, 2)));
      return relation(`${x} + ${y}`, s, String(b), b);
    },
  },
  {
    id: 'w1-szamegyenes', grade: 1, group: G_NUM, title: 'Számegyenes', instruction: 'Melyik szám ez?',
    gen: (rng) => {
      let ia = ri(rng, 1, 9);
      let ib = ri(rng, 11, 19);
      if (ia === 5) ia = 4;
      if (ib === 15) ib = 16;
      const figure: Figure = {
        kind: 'numberline', n: 20, major: 5,
        labels: [{ i: 0, text: ['0'] }, { i: 10, text: ['10'] }, { i: 20, text: ['20'] }],
        points: [{ i: ia, name: 'A' }, { i: ib, name: 'B' }],
      };
      return { key: textKey([ia, ib]), figure, body: ['A = ', blank(2), '     B = ', blank(2)], answer: [`A = ${ia},   B = ${ib}`] };
    },
  },
  {
    id: 'w1-paros', grade: 1, group: G_NUM, title: 'Páros vagy páratlan?',
    gen: (rng) => {
      const n = ri(rng, 1, 20);
      return { key: textKey([n]), body: [`${n}: `, blank(4.5)], answer: [n % 2 === 0 ? 'páros' : 'páratlan'] };
    },
  },

  // ─── Számolás 20-ig ────────────────────────────────────────────────────
  {
    id: 'w1-osszeadas-20', grade: 1, group: G_20, title: 'Összeadás 20-ig',
    gen: (rng) => {
      const e = ri(rng, 0, 8);
      const b = ri(rng, 1, 9 - e);
      const first = rng() < 0.75;
      const [x, y] = first ? [10 + e, b] : [b, 10 + e];
      return { key: textKey([x, y]), ...eq(`${x} + ${y}`, x + y) };
    },
  },
  {
    id: 'w1-kivonas-20', grade: 1, group: G_20, title: 'Kivonás 20-ig',
    gen: (rng) => {
      const a = ri(rng, 11, 20);
      const b = rng() < 0.2 ? 10 : ri(rng, 1, a - 10);
      return { key: textKey([a, b]), ...eq(`${a} ${MINUS} ${b}`, a - b) };
    },
  },
  {
    id: 'w1-tizes-atlepes', grade: 1, group: G_20, title: 'Tízes átlépés',
    gen: (rng) => {
      if (rng() < 0.5) {
        const a = ri(rng, 2, 9);
        const b = ri(rng, 11 - a, 9);
        return { key: textKey(['+', a, b]), ...eq(`${a} + ${b}`, a + b) };
      }
      const a = ri(rng, 11, 18);
      const b = ri(rng, a - 9, 9);
      return { key: textKey(['-', a, b]), ...eq(`${a} ${MINUS} ${b}`, a - b) };
    },
  },
  {
    id: 'w1-potlas-20', grade: 1, group: G_20, title: 'Hiányzó szám 20-ig', instruction: 'Pótold!',
    gen: (rng) => {
      if (rng() < 0.55) {
        const a = ri(rng, 2, 17);
        return missing(rng, a, ri(rng, 1, 20 - a), true);
      }
      const a = ri(rng, 11, 20);
      return missing(rng, a, ri(rng, 1, a - 1), false);
    },
  },
  {
    id: 'w1-harom-tag', grade: 1, group: G_20, title: 'Három szám',
    gen: (rng) => {
      const a = ri(rng, 1, 9);
      const b = ri(rng, 1, 9);
      if (rng() < 0.6) {
        const c = ri(rng, 1, Math.max(1, 20 - a - b));
        if (a + b + c <= 20) return { key: textKey(['++', a, b, c]), ...eq(`${a} + ${b} + ${c}`, a + b + c) };
      }
      const c = ri(rng, 1, a + b);
      return { key: textKey(['+-', a, b, c]), ...eq(`${a} + ${b} ${MINUS} ${c}`, a + b - c) };
    },
  },
  {
    id: 'w1-dupla-fele', grade: 1, group: G_20, title: 'Kétszer annyi, fele',
    gen: (rng) => {
      const n = ri(rng, 1, 10);
      if (rng() < 0.5) return { key: textKey(['d', n]), ...eq(`${n} + ${n}`, 2 * n) };
      return { key: textKey(['h', n]), body: [`${2 * n} fele: `, blank(2)], answer: [num(n)] };
    },
  },

  // ─── Sorozatok, csoportosítás ──────────────────────────────────────────
  {
    id: 'w1-sorozat', grade: 1, group: G_LOGIC, title: 'Folytasd a sort!',
    gen: (rng) => {
      const step = pick(rng, [1, 2, 2, 3, 5]);
      const up = rng() < 0.65;
      const start = up ? ri(rng, 0, 20 - 4 * step) : ri(rng, 4 * step, 20);
      const seq = [0, 1, 2, 3, 4].map((i) => start + (up ? i : -i) * step);
      return {
        key: textKey([start, step, up ? 1 : 0]),
        body: [`${seq.slice(0, 3).join(', ')}, `, blank(2), ', ', blank(2)],
        answer: [seq.join(', ')],
      };
    },
  },
  {
    id: 'w1-kakukk', grade: 1, group: G_LOGIC, title: 'Melyik nem illik?', instruction: 'Keresd a kakukktojást!',
    gen: (rng) => {
      const evenGroup = rng() < 0.5;
      const pool = Array.from({ length: 20 }, (_, i) => i + 1).filter((n) => (n % 2 === 0) === evenGroup);
      const others = Array.from({ length: 20 }, (_, i) => i + 1).filter((n) => (n % 2 === 0) !== evenGroup);
      const group = shuffle(rng, pool).slice(0, 3);
      const odd = pick(rng, others);
      const shown = shuffle(rng, [...group, odd]);
      return { key: textKey(shown), body: [`${shown.join(',  ')}:  `, blank(2)], answer: [`${odd} (a többi ${evenGroup ? 'páros' : 'páratlan'})`] };
    },
  },
  {
    id: 'w1-sorrend', grade: 1, group: G_LOGIC, title: 'Állítsd sorba!', instruction: 'A legkisebbtől kezdd!',
    gen: (rng) => {
      const nums = shuffle(rng, Array.from({ length: 21 }, (_, i) => i)).slice(0, 4);
      return {
        key: textKey(nums), body: [`${nums.join(',  ')}:  `, blank(6)],
        answer: [[...nums].sort((a, b) => a - b).join(' < ')],
      };
    },
  },

  // ─── Mérések ───────────────────────────────────────────────────────────
  {
    id: 'w1-ora', grade: 1, group: G_MEAS, title: 'Hány óra van?',
    gen: (rng) => {
      const h = ri(rng, 1, 12);
      return { key: textKey([h]), figure: { kind: 'clock', h, m: 0 }, body: [blank(2), ' óra'], answer: [`${h} óra`] };
    },
  },
  {
    id: 'w1-penz', grade: 1, group: G_MEAS, title: 'Mennyi pénz?',
    gen: (rng) => {
      const coins = [1, 2, 5, 10];
      for (;;) {
        const k = ri(rng, 2, 3);
        const picked = Array.from({ length: k }, () => pick(rng, coins)).sort((a, b) => b - a);
        const sum = picked.reduce((a, b) => a + b, 0);
        if (sum > 20) continue;
        return { key: textKey(picked), body: [`${picked.map((c) => `${c} Ft`).join(' + ')} = `, blank(2), ' Ft'], answer: [`${sum} Ft`] };
      }
    },
  },
  {
    id: 'w1-mertekek', grade: 1, group: G_MEAS, title: 'Számolás mértékegységgel',
    gen: (rng) => {
      const u = pick(rng, ['cm', 'm', 'kg', 'l', 'dl']);
      const a = ri(rng, 2, 15);
      const plus = rng() < 0.55;
      const b = plus ? ri(rng, 1, 20 - a) : ri(rng, 1, a - 1);
      return {
        key: textKey([u, a, b, plus ? 1 : 0]),
        body: [`${a} ${u} ${plus ? '+' : MINUS} ${b} ${u} = `, blank(2), ` ${u}`],
        answer: [`${plus ? a + b : a - b} ${u}`],
      };
    },
  },
  {
    id: 'w1-mertek-relacio', grade: 1, group: G_MEAS, title: 'Melyik a több?', instruction: 'Tedd ki a jelet: <, >, =',
    gen: (rng) => {
      const u = pick(rng, ['cm', 'm', 'kg', 'l', 'dl']);
      const a = ri(rng, 1, 20);
      const b = rng() < 0.15 ? a : ri(rng, 1, 20);
      return relation(`${a} ${u}`, a, `${b} ${u}`, b);
    },
  },
  {
    id: 'w1-napok', grade: 1, group: G_MEAS, title: 'A hét napjai',
    gen: (rng) => {
      const i = ri(rng, 0, 6);
      const after = rng() < 0.5;
      const j = (i + (after ? 1 : 6)) % 7;
      return { key: textKey([i, after ? 1 : 0]), body: [`${DAYS[i]} ${after ? 'után' : 'előtt'}: `, blank(5)], answer: [DAYS[j]] };
    },
  },

  // ─── Geometria ─────────────────────────────────────────────────────────
  {
    id: 'w1-sikidom-nev', grade: 1, group: G_GEO, title: 'Mi a neve?',
    gen: (rng) => {
      const s = randomShape(rng, ['háromszög', 'négyzet', 'téglalap', 'háromszög', 'négyzet', 'téglalap']);
      return { key: textKey([s.name, s.variant]), figure: shapeFigure(s.pts), body: [blank(6)], answer: [s.name] };
    },
  },
  {
    id: 'w1-csucsok', grade: 1, group: G_GEO, title: 'Hány csúcsa van?',
    gen: (rng) => {
      const s = randomShape(rng, SHAPES_G1);
      return { key: textKey([s.name, s.variant]), figure: shapeFigure(s.pts), body: [blank(2), ' csúcs'], answer: [`${s.sides} csúcs`] };
    },
  },
];
