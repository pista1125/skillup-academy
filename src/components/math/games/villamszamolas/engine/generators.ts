/**
 * Villámszámolás – feladattípusok 1–8. osztályig.
 *
 * Minden típus egy generátor: a kapott (seedelhető) véletlenből állít elő egy kérdést,
 * így a tanári játékban mindenki ugyanazt a kérdéssort kapja.
 */
import type { QuestionDraft, QuestionType, Rng } from './types';
import { pick, randInt } from './rng';
import { ans, fmt, fmtP, gcd, lcm, reduced, sup, toRoman } from './format';

// ---------------------------------------------------------------------------
// Segédek
// ---------------------------------------------------------------------------

const int = (prompt: string, answer: number, extra: Partial<QuestionDraft> = {}): QuestionDraft => ({
  prompt,
  answer: ans(answer),
  kind: Number.isInteger(answer) ? 'int' : 'decimal',
  ...extra,
});

/** -nak / -nek rag egy szám után (a kiejtett alak utolsó szava szerint). */
export function nakNek(n: number): string {
  const backUnits = [3, 6, 8]; // három, hat, nyolc
  const backTens = [2, 3, 6, 8]; // húsz, harminc, hatvan, nyolcvan
  const a = Math.abs(n);
  let back: boolean;
  if (a % 10 !== 0) back = backUnits.includes(a % 10);
  else if (a % 100 !== 0) back = backTens.includes((a % 100) / 10);
  else if (a % 1000 !== 0) back = true; // száz
  else back = false; // ezer
  return `${fmt(n)}-${back ? 'nak' : 'nek'}`;
}

/** Névelő egy szám elé: „az”, ha a kiejtett alak magánhangzóval kezdődik (1, 5, 50, 1000 …). */
export function az(n: number): string {
  if (n < 0) return 'a'; // „mínusz …”
  const digits = String(Math.trunc(n));
  if (digits[0] === '5') return 'az';
  if (digits[0] === '1' && (digits.length === 1 || digits.length === 4)) return 'az';
  return 'a';
}

const MULT_KEY =(a: number, b: number) => `m:${Math.min(a, b)}:${Math.max(a, b)}`;

/** Szorzás a megadott szorzókkal; a másik tényező 1–10. */
function multFact(rng: Rng, factors: number[]): QuestionDraft {
  const a = pick(rng, factors);
  const b = randInt(rng, 1, 10);
  const [x, y] = rng() < 0.5 ? [a, b] : [b, a];
  return int(`${x} · ${y}`, x * y, { key: MULT_KEY(x, y) });
}

/** Bennfoglaló osztás a megadott osztókkal. */
function divFact(rng: Rng, divisors: number[]): QuestionDraft {
  const d = pick(rng, divisors);
  const q = randInt(rng, 1, 10);
  return int(`${d * q} : ${d}`, q, { key: MULT_KEY(d, q) });
}

interface UnitPair {
  big: string;
  small: string;
  ratio: number;
}

/** Egész értékű átváltás (nagyobb → kisebb vagy pontosan osztható kisebb → nagyobb). */
function unitInt(rng: Rng, pairs: UnitPair[], maxBig = 9): QuestionDraft {
  const p = pick(rng, pairs);
  const big = randInt(rng, 1, maxBig);
  if (rng() < 0.6) {
    return int(`${fmt(big)} ${p.big} = ? ${p.small}`, big * p.ratio, { suffix: p.small });
  }
  return int(`${fmt(big * p.ratio)} ${p.small} = ? ${p.big}`, big, { suffix: p.big });
}

// ---------------------------------------------------------------------------
// 1. osztály
// ---------------------------------------------------------------------------

const GRADE1: QuestionType[] = [
  {
    id: 'g1-add10', grade: 1, title: 'Összeadás 10-ig', example: '4 + 5',
    gen: (r) => { const a = randInt(r, 0, 10); const b = randInt(r, 0, 10 - a); return int(`${a} + ${b}`, a + b); },
  },
  {
    id: 'g1-sub10', grade: 1, title: 'Kivonás 10-ig', example: '9 − 3',
    gen: (r) => { const a = randInt(r, 1, 10); const b = randInt(r, 0, a); return int(`${a} − ${b}`, a - b); },
  },
  {
    id: 'g1-pairs10', grade: 1, title: 'Párok 10-re', example: '7 + ? = 10',
    gen: (r) => { const a = randInt(r, 0, 10); return int(`${a} + ? = 10`, 10 - a); },
  },
  {
    id: 'g1-missing', grade: 1, title: 'Hiányzó szám (pótlás)', example: '4 + ? = 9',
    gen: (r) => {
      const c = randInt(r, 3, 20); const a = randInt(r, 0, c);
      return rng01(r) ? int(`${a} + ? = ${c}`, c - a) : int(`? + ${a} = ${c}`, c - a);
    },
  },
  {
    id: 'g1-add20', grade: 1, title: 'Összeadás 20-ig', example: '8 + 7',
    gen: (r) => { const a = randInt(r, 2, 18); const b = randInt(r, 1, 20 - a); return int(`${a} + ${b}`, a + b); },
  },
  {
    id: 'g1-sub20', grade: 1, title: 'Kivonás 20-ig', example: '15 − 8',
    gen: (r) => { const a = randInt(r, 8, 20); const b = randInt(r, 1, a); return int(`${a} − ${b}`, a - b); },
  },
  {
    id: 'g1-neighbors', grade: 1, title: 'Számszomszédok', example: '14 után jön: ?',
    gen: (r) => {
      const n = randInt(r, 1, 19);
      return rng01(r) ? int(`${n} után jön: ?`, n + 1) : int(`${n} előtt áll: ?`, n - 1);
    },
  },
  {
    id: 'g1-compare', grade: 1, title: 'Nagyobb, kisebb, egyenlő', example: '7 ? 9  (<, >, =)',
    gen: (r) => {
      const a = randInt(r, 0, 20);
      const b = r() < 0.15 ? a : randInt(r, 0, 20);
      return { prompt: `${a}  ?  ${b}`, hint: 'Írd be: <, > vagy =', kind: 'relation', answer: a < b ? '<' : a > b ? '>' : '=' };
    },
  },
];

function rng01(r: Rng): boolean {
  return r() < 0.5;
}

// ---------------------------------------------------------------------------
// 2. osztály
// ---------------------------------------------------------------------------

const GRADE2: QuestionType[] = [
  {
    id: 'g2-tens', grade: 2, title: 'Kerek tízesek 100-ig', example: '30 + 40',
    gen: (r) => {
      const a = randInt(r, 1, 9) * 10;
      if (rng01(r)) { const b = randInt(r, 1, 10 - a / 10) * 10; return int(`${a} + ${b}`, a + b); }
      const b = randInt(r, 0, a / 10) * 10; return int(`${a} − ${b}`, a - b);
    },
  },
  {
    id: 'g2-add100', grade: 2, title: 'Kétjegyű ± egyjegyű (átlépéssel)', example: '47 + 8',
    gen: (r) => {
      if (rng01(r)) { const a = randInt(r, 11, 91); const b = randInt(r, 2, Math.min(9, 100 - a)); return int(`${a} + ${b}`, a + b); }
      const a = randInt(r, 11, 99); const b = randInt(r, 2, 9); return int(`${a} − ${b}`, a - b);
    },
  },
  {
    id: 'g2-add2d', grade: 2, title: 'Kétjegyű ± kétjegyű', example: '34 + 25',
    gen: (r) => {
      if (rng01(r)) { const a = randInt(r, 11, 80); const b = randInt(r, 10, 99 - a); return int(`${a} + ${b}`, a + b); }
      const a = randInt(r, 30, 99); const b = randInt(r, 10, a - 5); return int(`${a} − ${b}`, a - b);
    },
  },
  {
    id: 'g2-mult-small', grade: 2, title: 'Kisegyszeregy (2, 3, 4, 5, 10)', example: '4 · 7',
    gen: (r) => multFact(r, [2, 3, 4, 5, 10]),
  },
  {
    id: 'g2-div-small', grade: 2, title: 'Bennfoglalás (2, 3, 4, 5, 10)', example: '35 : 5',
    gen: (r) => divFact(r, [2, 3, 4, 5, 10]),
  },
  {
    id: 'g2-half-double', grade: 2, title: 'Fele, kétszerese', example: '18 fele',
    gen: (r) => {
      if (rng01(r)) { const n = randInt(r, 1, 50) * 2; return int(`${n} fele`, n / 2); }
      const n = randInt(r, 1, 50); return int(`${n} kétszerese`, n * 2);
    },
  },
  {
    id: 'g2-parity', grade: 2, title: 'Páros vagy páratlan?', example: '37 → páratlan',
    gen: (r) => {
      const n = randInt(r, 0, 100);
      return { prompt: `${n}`, hint: 'Páros vagy páratlan?', kind: 'word', answer: n % 2 === 0 ? 'páros' : 'páratlan' };
    },
  },
  {
    id: 'g2-roman', grade: 2, title: 'Római számok XX-ig', example: 'XIV = ?',
    gen: (r) => {
      const n = randInt(r, 1, 20);
      if (r() < 0.65) return int(`${toRoman(n)} = ?`, n);
      return { prompt: `${n} római számmal`, kind: 'roman', answer: toRoman(n), hint: 'I, V, X betűkkel' };
    },
  },
  {
    id: 'g2-units', grade: 2, title: 'Mértékegységek (m–cm, óra–perc)', example: '3 m = ? cm',
    gen: (r) => unitInt(r, [
      { big: 'm', small: 'cm', ratio: 100 },
      { big: 'óra', small: 'perc', ratio: 60 },
      { big: 'nap', small: 'óra', ratio: 24 },
      { big: 'hét', small: 'nap', ratio: 7 },
    ], 4),
  },
];

// ---------------------------------------------------------------------------
// 3. osztály
// ---------------------------------------------------------------------------

const GRADE3: QuestionType[] = [
  {
    id: 'g3-mult', grade: 3, title: 'Szorzótábla (teljes egyszeregy)', example: '7 · 8',
    gen: (r) => multFact(r, [2, 3, 4, 5, 6, 7, 8, 9, 10]),
  },
  {
    id: 'g3-div', grade: 3, title: 'Bennfoglalás (teljes)', example: '56 : 8',
    gen: (r) => divFact(r, [2, 3, 4, 5, 6, 7, 8, 9, 10]),
  },
  {
    id: 'g3-divrem', grade: 3, title: 'Maradékos osztás – a maradék', example: '29 : 4 maradéka',
    gen: (r) => {
      const d = randInt(r, 3, 9); const q = randInt(r, 2, 9); const m = randInt(r, 0, d - 1);
      return int(`${d * q + m} : ${d} maradéka`, m);
    },
  },
  {
    id: 'g3-hundreds', grade: 3, title: 'Kerek számok 1000-ig', example: '350 + 200',
    gen: (r) => {
      const a = randInt(r, 1, 8) * 100 + (rng01(r) ? randInt(r, 1, 9) * 10 : 0);
      if (rng01(r)) { const b = randInt(r, 1, Math.max(1, Math.floor((1000 - a) / 100))) * 100; return int(`${a} + ${b}`, a + b); }
      const big = randInt(r, 3, 10) * 100; const b = randInt(r, 1, big / 100 - 1) * (rng01(r) ? 100 : 10);
      return int(`${big} − ${b}`, big - b);
    },
  },
  {
    id: 'g3-round-mult', grade: 3, title: 'Kerek tízesek szorzása, osztása', example: '30 · 4',
    gen: (r) => {
      const a = randInt(r, 2, 9); const b = randInt(r, 2, 9);
      return rng01(r) ? int(`${a * 10} · ${b}`, a * b * 10) : int(`${a * b * 10} : ${b}`, a * 10);
    },
  },
  {
    id: 'g3-units', grade: 3, title: 'Hosszúság, tömeg, űrtartalom', example: '4 dm = ? cm',
    gen: (r) => unitInt(r, [
      { big: 'm', small: 'dm', ratio: 10 },
      { big: 'm', small: 'cm', ratio: 100 },
      { big: 'dm', small: 'cm', ratio: 10 },
      { big: 'cm', small: 'mm', ratio: 10 },
      { big: 'kg', small: 'dkg', ratio: 100 },
      { big: 'dkg', small: 'g', ratio: 10 },
      { big: 'l', small: 'dl', ratio: 10 },
      { big: 'dl', small: 'cl', ratio: 10 },
      { big: 'l', small: 'cl', ratio: 100 },
    ]),
  },
  {
    id: 'g3-roman', grade: 3, title: 'Római számok', example: 'XLVII = ?',
    gen: (r) => {
      const n = r() < 0.7 ? randInt(r, 1, 100) : randInt(r, 100, 1000);
      if (r() < 0.65) return int(`${toRoman(n)} = ?`, n);
      return { prompt: `${n} római számmal`, kind: 'roman', answer: toRoman(n) };
    },
  },
];

// ---------------------------------------------------------------------------
// 4. osztály
// ---------------------------------------------------------------------------

const PART_NAMES: Record<number, string> = {
  2: 'fele', 3: 'harmada', 4: 'negyede', 5: 'ötöde', 6: 'hatoda', 8: 'nyolcada', 10: 'tizede',
};

const GRADE4: QuestionType[] = [
  {
    id: 'g4-round-mult', grade: 4, title: 'Kerek számok szorzása', example: '600 · 7',
    gen: (r) => {
      const a = randInt(r, 2, 9) * pick(r, [10, 100, 1000]); const b = randInt(r, 2, 9);
      return int(`${fmt(a)} · ${b}`, a * b);
    },
  },
  {
    id: 'g4-round-div', grade: 4, title: 'Kerek számok osztása', example: '2400 : 6',
    gen: (r) => {
      const q = randInt(r, 2, 9) * pick(r, [10, 100]); const d = randInt(r, 2, 9);
      return int(`${fmt(q * d)} : ${d}`, q);
    },
  },
  {
    id: 'g4-mult2x1', grade: 4, title: 'Kétjegyű · egyjegyű fejben', example: '23 · 4',
    gen: (r) => { const a = randInt(r, 11, 49); const b = randInt(r, 2, 9); return int(`${a} · ${b}`, a * b); },
  },
  {
    id: 'g4-rounding', grade: 4, title: 'Kerekítés', example: '3476 tízesre',
    gen: (r) => {
      const n = randInt(r, 1000, 9999);
      const [to, name] = pick(r, [[10, 'tízesre'], [100, 'százasra'], [1000, 'ezresre']] as const);
      return int(`${fmt(n)} kerekítve ${name}`, Math.round(n / to) * to);
    },
  },
  {
    id: 'g4-part-of', grade: 4, title: 'Egy mennyiség része', example: '20-nak a negyede',
    gen: (r) => {
      const d = pick(r, [2, 3, 4, 5, 6, 8, 10]);
      if (r() < 0.6) { const n = d * randInt(r, 2, 12); return int(`${nakNek(n)} a ${PART_NAMES[d]}`, n / d); }
      const d2 = pick(r, [3, 4, 5, 6, 8, 10]); const k = randInt(r, 2, d2 - 1); const n = d2 * randInt(r, 2, 10);
      return int(`${nakNek(n)} a ${k}/${d2} része`, (n / d2) * k);
    },
  },
  {
    id: 'g4-time', grade: 4, title: 'Időmértékek', example: '2 óra 15 perc = ? perc',
    gen: (r) => {
      if (r() < 0.3) {
        const h = randInt(r, 1, 4); const m = pick(r, [5, 10, 15, 20, 30, 45]);
        return int(`${h} óra ${m} perc = ? perc`, h * 60 + m, { suffix: 'perc' });
      }
      return unitInt(r, [
        { big: 'óra', small: 'perc', ratio: 60 },
        { big: 'perc', small: 'mp', ratio: 60 },
        { big: 'nap', small: 'óra', ratio: 24 },
        { big: 'hét', small: 'nap', ratio: 7 },
        { big: 'év', small: 'hónap', ratio: 12 },
      ], 6);
    },
  },
  {
    id: 'g4-units', grade: 4, title: 'Mértékegységek (km, t, hl)', example: '3 km = ? m',
    gen: (r) => unitInt(r, [
      { big: 'km', small: 'm', ratio: 1000 },
      { big: 'm', small: 'mm', ratio: 1000 },
      { big: 't', small: 'kg', ratio: 1000 },
      { big: 'kg', small: 'g', ratio: 1000 },
      { big: 'hl', small: 'l', ratio: 100 },
      { big: 'l', small: 'ml', ratio: 1000 },
    ]),
  },
  {
    id: 'g4-perimeter', grade: 4, title: 'Kerület (négyzet, téglalap)', example: 'Téglalap 5 cm × 8 cm',
    gen: (r) => {
      if (rng01(r)) { const a = randInt(r, 2, 25); return int(`Négyzet, oldala ${a} cm. Kerülete?`, 4 * a, { suffix: 'cm' }); }
      const a = randInt(r, 2, 15); const b = randInt(r, 2, 15);
      return int(`Téglalap: ${a} cm és ${b} cm. Kerülete?`, 2 * (a + b), { suffix: 'cm' });
    },
  },
];

// ---------------------------------------------------------------------------
// 5. osztály
// ---------------------------------------------------------------------------

/** Két tizedesjegyig: egész „századokban” számolunk, hogy ne legyen lebegőpontos hiba. */
const dec = (hundredths: number) => hundredths / 100;

const ANGLE_KINDS: { answer: string; accepted: string[]; deg: (r: Rng) => number }[] = [
  { answer: 'nullszög', accepted: ['null', 'nulla', 'nullaszög'], deg: () => 0 },
  { answer: 'hegyesszög', accepted: ['hegyes'], deg: (r) => randInt(r, 1, 89) },
  { answer: 'derékszög', accepted: ['derék'], deg: () => 90 },
  { answer: 'tompaszög', accepted: ['tompa'], deg: (r) => randInt(r, 91, 179) },
  { answer: 'egyenesszög', accepted: ['egyenes'], deg: () => 180 },
  { answer: 'homorúszög', accepted: ['homorú', 'konkáv', 'konkávszög'], deg: (r) => randInt(r, 181, 359) },
  { answer: 'teljesszög', accepted: ['teljes'], deg: () => 360 },
];

const GRADE5: QuestionType[] = [
  {
    id: 'g5-times20', grade: 5, title: 'Szorzás 20-ig', example: '13 · 7',
    gen: (r) => { const a = randInt(r, 11, 20); const b = randInt(r, 2, 9); return rng01(r) ? int(`${a} · ${b}`, a * b) : int(`${b} · ${a}`, a * b); },
  },
  {
    id: 'g5-order', grade: 5, title: 'Műveleti sorrend', example: '3 + 4 · 5',
    gen: (r) => {
      const a = randInt(r, 2, 9); const b = randInt(r, 2, 9); const c = randInt(r, 2, 9);
      switch (randInt(r, 0, 3)) {
        case 0: return int(`${a} + ${b} · ${c}`, a + b * c);
        case 1: return int(`(${a} + ${b}) · ${c}`, (a + b) * c);
        case 2: { const big = b * c + randInt(r, 0, 20); return int(`${big} − ${b * c} : ${c}`, big - b); }
        default: { const d = randInt(r, 2, 5); return int(`${a} · ${b} − ${c} · ${d}`, a * b - c * d); }
      }
    },
  },
  {
    id: 'g5-int-add', grade: 5, title: 'Egész számok összeadása, kivonása', example: '−3 + 7',
    gen: (r) => {
      const a = randInt(r, -20, 20); const b = randInt(r, 1, 20);
      return rng01(r) ? int(`${fmt(a)} + ${b}`, a + b) : int(`${fmt(a)} − ${b}`, a - b);
    },
  },
  {
    id: 'g5-dec-add', grade: 5, title: 'Tizedes törtek ±', example: '0,7 + 0,6',
    gen: (r) => {
      const step = rng01(r) ? 10 : 1; // tizedekben vagy századokban
      const a = randInt(r, 1, 50) * step; const b = randInt(r, 1, 50) * step;
      if (rng01(r)) return int(`${fmt(dec(a))} + ${fmt(dec(b))}`, dec(a + b));
      const [x, y] = a >= b ? [a, b] : [b, a];
      return int(`${fmt(dec(x))} − ${fmt(dec(y))}`, dec(x - y));
    },
  },
  {
    id: 'g5-dec-shift', grade: 5, title: 'Szorzás, osztás 10-zel, 100-zal, 1000-rel', example: '3,47 · 100',
    gen: (r) => {
      const h = randInt(r, 1, 9999); const x = dec(h);
      const p = pick(r, [10, 100, 1000]);
      return rng01(r) ? int(`${fmt(x)} · ${fmt(p)}`, (h * p) / 100) : int(`${fmt(x)} : ${fmt(p)}`, h / (100 * p));
    },
  },
  {
    id: 'g5-frac-simplify', grade: 5, title: 'Törtek egyszerűsítése', example: '12/18 = ?',
    gen: (r) => {
      let d = randInt(r, 2, 9); let n = randInt(r, 1, d - 1);
      const g = gcd(n, d); n /= g; d /= g;
      const k = randInt(r, 2, 6);
      return { prompt: `${n * k}/${d * k} = ?`, hint: 'A legegyszerűbb alak (pl. 2/3)', kind: 'fraction-reduced', answer: `${n}/${d}` };
    },
  },
  {
    id: 'g5-frac-expand', grade: 5, title: 'Törtek bővítése', example: '3/4 = ?/20',
    gen: (r) => {
      let d = randInt(r, 2, 9); let n = randInt(r, 1, d - 1);
      const g = gcd(n, d); n /= g; d /= g;
      const k = randInt(r, 2, 8);
      return rng01(r) ? int(`${n}/${d} = ?/${d * k}`, n * k) : int(`${n}/${d} = ${n * k}/?`, d * k);
    },
  },
  {
    id: 'g5-frac-add', grade: 5, title: 'Egyenlő nevezőjű törtek ±', example: '2/7 + 3/7',
    gen: (r) => {
      const d = randInt(r, 3, 12); const a = randInt(r, 1, d - 1); const b = randInt(r, 1, d - 1);
      if (rng01(r)) return { prompt: `${a}/${d} + ${b}/${d}`, hint: 'Törtként (pl. 5/7)', kind: 'fraction', answer: reduced(a + b, d) };
      const [x, y] = a >= b ? [a, b] : [b, a];
      return { prompt: `${x}/${d} − ${y}/${d}`, hint: 'Törtként (pl. 2/7)', kind: 'fraction', answer: reduced(x - y, d) };
    },
  },
  {
    id: 'g5-units-dec', grade: 5, title: 'Mértékegység-váltás tizedes törttel', example: '2,5 m = ? cm',
    gen: (r) => {
      const p = pick(r, [
        { big: 'km', small: 'm', ratio: 1000 },
        { big: 'm', small: 'cm', ratio: 100 },
        { big: 'm', small: 'dm', ratio: 10 },
        { big: 'kg', small: 'g', ratio: 1000 },
        { big: 't', small: 'kg', ratio: 1000 },
        { big: 'l', small: 'dl', ratio: 10 },
        { big: 'l', small: 'ml', ratio: 1000 },
      ]);
      const tenths = randInt(r, 1, 99); // a nagyobb egységben: 0,1 … 9,9
      const big = tenths / 10;
      const small = (tenths * p.ratio) / 10;
      return rng01(r)
        ? int(`${fmt(big)} ${p.big} = ? ${p.small}`, small, { suffix: p.small })
        : int(`${fmt(small)} ${p.small} = ? ${p.big}`, big, { suffix: p.big });
    },
  },
  {
    id: 'g5-angles', grade: 5, title: 'Szögek fajtái', example: '135° → tompaszög',
    gen: (r) => {
      const k = pick(r, ANGLE_KINDS);
      return { prompt: `${k.deg(r)}°`, hint: 'Milyen szög? (pl. hegyesszög)', kind: 'word', answer: k.answer, accepted: k.accepted };
    },
  },
  {
    id: 'g5-divisor', grade: 5, title: 'Osztója-e?', example: 'Osztója-e a 6 a 84-nek?',
    gen: (r) => {
      const d = randInt(r, 2, 12);
      const yes = rng01(r);
      let n = d * randInt(r, 2, 15);
      if (!yes) n += randInt(r, 1, d - 1);
      return { prompt: `Osztója-e ${az(d)} ${d} ${az(n)} ${nakNek(n)}?`, hint: 'igen / nem', kind: 'yesno', answer: yes ? 'igen' : 'nem' };
    },
  },
  {
    id: 'g5-area', grade: 5, title: 'Téglalap, négyzet területe', example: '6 cm × 4 cm → 24 cm²',
    gen: (r) => {
      switch (randInt(r, 0, 2)) {
        case 0: { const a = randInt(r, 2, 12); const b = randInt(r, 2, 12); return int(`Téglalap: ${a} cm × ${b} cm. Területe?`, a * b, { suffix: 'cm²' }); }
        case 1: { const a = randInt(r, 2, 15); return int(`Négyzet, oldala ${a} cm. Területe?`, a * a, { suffix: 'cm²' }); }
        default: { const a = randInt(r, 2, 12); return int(`Négyzet területe ${a * a} cm². Oldala?`, a, { suffix: 'cm' }); }
      }
    },
  },
];

// ---------------------------------------------------------------------------
// 6. osztály
// ---------------------------------------------------------------------------

/** Valódi, tovább nem egyszerűsíthető tört (számláló < nevező ≤ 9). */
function properFraction(r: Rng): [number, number] {
  for (;;) {
    const d = randInt(r, 2, 9); const n = randInt(r, 1, d - 1);
    if (gcd(n, d) === 1) return [n, d];
  }
}

const DIV_RULES = [2, 3, 4, 5, 6, 9, 10, 25];
const DIV_SUFFIX: Record<number, string> = {
  2: '2-vel', 3: '3-mal', 4: '4-gyel', 5: '5-tel', 6: '6-tal', 9: '9-cel', 10: '10-zel', 25: '25-tel',
};

const GRADE6: QuestionType[] = [
  {
    id: 'g6-int-ops', grade: 6, title: 'Egész számok műveletei', example: '(−6) · 4',
    gen: (r) => {
      const a = randInt(r, -12, 12) || 3; const b = randInt(r, -12, 12) || -2;
      switch (randInt(r, 0, 3)) {
        case 0: return int(`${fmt(a)} · ${fmtP(b)}`, a * b);
        case 1: return int(`${fmt(a * b)} : ${fmtP(b)}`, a);
        case 2: return int(`${fmt(a)} − ${fmtP(b)}`, a - b);
        default: return int(`${fmt(a)} + ${fmtP(b)}`, a + b);
      }
    },
  },
  {
    id: 'g6-divisibility', grade: 6, title: 'Oszthatósági szabályok', example: 'Osztható 3-mal: 2571?',
    gen: (r) => {
      const d = pick(r, DIV_RULES);
      const yes = rng01(r);
      let n = d * randInt(r, Math.ceil(100 / d), Math.floor(99999 / d));
      if (!yes) n += randInt(r, 1, d - 1);
      return { prompt: `${fmt(n)} osztható ${DIV_SUFFIX[d]}?`, hint: 'igen / nem', kind: 'yesno', answer: yes ? 'igen' : 'nem' };
    },
  },
  {
    id: 'g6-gcd', grade: 6, title: 'Legnagyobb közös osztó', example: '(12; 18) = ?',
    gen: (r) => {
      const g = randInt(r, 2, 12);
      let x = randInt(r, 1, 6); let y = randInt(r, 1, 7);
      while (gcd(x, y) !== 1 || x === y) { x = randInt(r, 1, 6); y = randInt(r, 2, 7); }
      return int(`(${g * x}; ${g * y}) = ?`, g, { hint: 'A legnagyobb közös osztó' });
    },
  },
  {
    id: 'g6-lcm', grade: 6, title: 'Legkisebb közös többszörös', example: '[4; 6] = ?',
    gen: (r) => {
      let a = randInt(r, 2, 12); let b = randInt(r, 2, 15);
      while (a === b) b = randInt(r, 2, 15);
      return int(`[${a}; ${b}] = ?`, lcm(a, b), { hint: 'A legkisebb közös többszörös' });
    },
  },
  {
    id: 'g6-frac-mult', grade: 6, title: 'Tört szorzása, osztása', example: '3/4 · 2/5',
    gen: (r) => {
      const [n, d] = properFraction(r);
      switch (randInt(r, 0, 2)) {
        case 0: { const k = d * randInt(r, 1, 6); return { prompt: `${n}/${d} · ${k}`, kind: 'fraction', answer: reduced(n * k, d) }; }
        case 1: {
          const [n2, d2] = properFraction(r);
          return { prompt: `${n}/${d} · ${n2}/${d2}`, hint: 'Törtként (pl. 3/10)', kind: 'fraction', answer: reduced(n * n2, d * d2) };
        }
        default: {
          const k = randInt(r, 2, 5);
          return { prompt: `${n}/${d} : ${k}`, hint: 'Törtként', kind: 'fraction', answer: reduced(n, d * k) };
        }
      }
    },
  },
  {
    id: 'g6-reciprocal', grade: 6, title: 'Reciprok', example: '3/7 reciproka',
    gen: (r) => {
      if (r() < 0.3) { const n = randInt(r, 2, 12); return { prompt: `${n} reciproka`, hint: 'Törtként (pl. 1/5)', kind: 'fraction', answer: `1/${n}` }; }
      let n = randInt(r, 1, 11); let d = randInt(r, 2, 12);
      while (n === d) d = randInt(r, 2, 12);
      const g = gcd(n, d); n /= g; d /= g;
      if (d === 1) d = n + 1; // ne legyen egész szám törtként felírva
      return { prompt: `${n}/${d} reciproka`, hint: 'Törtként', kind: 'fraction', answer: reduced(d, n) };
    },
  },
  {
    id: 'g6-dec-mult', grade: 6, title: 'Tizedes törtek szorzása', example: '0,3 · 0,4',
    gen: (r) => {
      const a = randInt(r, 1, 25); const b = randInt(r, 2, 9);
      return rng01(r) ? int(`${fmt(a / 10)} · ${fmt(b / 10)}`, (a * b) / 100) : int(`${fmt(a / 10)} · ${b}`, (a * b) / 10);
    },
  },
  {
    id: 'g6-percent', grade: 6, title: 'Egyszerű százalékok', example: '250-nek a 10%-a',
    gen: (r) => {
      const [p, step] = pick(r, [[10, 10], [50, 2], [25, 4], [20, 5], [1, 100], [75, 4], [200, 1]] as const);
      const base = step * randInt(r, 2, p === 1 ? 20 : 60);
      return int(`${nakNek(base)} a ${p}%-a`, (base * p) / 100);
    },
  },
  {
    id: 'g6-angle-pairs', grade: 6, title: 'Szögpárok', example: '65° mellékszöge',
    gen: (r) => {
      const x = randInt(r, 5, 85) + (r() < 0.5 ? 0 : 90);
      const kind = x < 90 ? randInt(r, 0, 2) : randInt(r, 0, 1);
      if (kind === 0) return int(`${x}° mellékszöge`, 180 - x, { suffix: '°' });
      if (kind === 1) return int(`${x}° csúcsszöge`, x, { suffix: '°' });
      return int(`${x}° pótszöge`, 90 - x, { suffix: '°' });
    },
  },
];

// ---------------------------------------------------------------------------
// 7. osztály
// ---------------------------------------------------------------------------

const POLYGONS: [number, string][] = [
  [3, 'háromszög'], [4, 'négyszög'], [5, 'ötszög'], [6, 'hatszög'], [7, 'hétszög'],
  [8, 'nyolcszög'], [9, 'kilencszög'], [10, 'tízszög'], [12, 'tizenkétszög'],
];

const GRADE7: QuestionType[] = [
  {
    id: 'g7-powers', grade: 7, title: 'Hatványok', example: '2⁵',
    gen: (r) => {
      const [b, e] = pick(r, [
        [2, randInt(r, 2, 10)], [3, randInt(r, 2, 5)], [4, randInt(r, 2, 4)], [5, randInt(r, 2, 4)],
        [10, randInt(r, 2, 6)], [-2, randInt(r, 2, 6)], [-3, randInt(r, 2, 3)], [-1, randInt(r, 3, 12)],
      ] as const);
      return int(`${fmtP(b)}${sup(e)}`, b ** e);
    },
  },
  {
    id: 'g7-squares', grade: 7, title: 'Négyzetszámok', example: '13²',
    gen: (r) => { const n = randInt(r, 2, 25); return int(`${n}²`, n * n); },
  },
  {
    id: 'g7-sqrt', grade: 7, title: 'Négyzetgyök', example: '√144',
    gen: (r) => { const n = randInt(r, 1, 20); return int(`√${n * n}`, n); },
  },
  {
    id: 'g7-equation', grade: 7, title: 'Egyszerű egyenletek', example: '3x = 21',
    gen: (r) => {
      const x = randInt(r, -9, 15); const a = randInt(r, 2, 9); const b = randInt(r, 1, 20);
      const pre = { prefix: 'x =' };
      switch (randInt(r, 0, 4)) {
        case 0: return int(`x + ${b} = ${fmt(x + b)}`, x, pre);
        case 1: return int(`x − ${b} = ${fmt(x - b)}`, x, pre);
        case 2: return int(`${a}x = ${fmt(a * x)}`, x, pre);
        case 3: return int(`x : ${a} = ${fmt(x)}`, a * x, pre);
        default: return int(`${a}x + ${b} = ${fmt(a * x + b)}`, x, pre);
      }
    },
  },
  {
    id: 'g7-percent', grade: 7, title: 'Százalékszámítás', example: 'Hány %-a 15 a 60-nak?',
    gen: (r) => {
      const p = pick(r, [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]);
      const base = 20 * randInt(r, 1, 25);
      const part = (base * p) / 100;
      switch (randInt(r, 0, 2)) {
        case 0: return int(`${nakNek(base)} a ${p}%-a`, part);
        case 1: return int(`${fmt(part)} hány %-a ${az(base)} ${nakNek(base)}?`, p, { suffix: '%' });
        default: return int(`Minek a ${p}%-a ${fmt(part)}?`, base);
      }
    },
  },
  {
    id: 'g7-proportion', grade: 7, title: 'Egyenes és fordított arányosság', example: '3 kg 900 Ft → 5 kg?',
    gen: (r) => {
      if (rng01(r)) {
        const unit = 10 * randInt(r, 5, 60); const a = randInt(r, 2, 6); let b = randInt(r, 2, 9);
        if (b === a) b++;
        return int(`${a} kg ${fmt(a * unit)} Ft. ${b} kg?`, b * unit, { suffix: 'Ft' });
      }
      const work = pick(r, [12, 24, 36, 60]);
      const divs = [2, 3, 4, 6, 12].filter((d) => work % d === 0 && d !== work);
      const a = pick(r, divs); let b = pick(r, divs);
      if (b === a) b = divs[(divs.indexOf(a) + 1) % divs.length];
      return int(`${a} munkás ${work / a} nap alatt végez. ${b} munkás?`, work / b, { suffix: 'nap' });
    },
  },
  {
    id: 'g7-polygon-angles', grade: 7, title: 'Sokszögek szögei', example: 'Hatszög belső szögeinek összege',
    gen: (r) => {
      if (rng01(r)) {
        const [n, name] = pick(r, POLYGONS);
        return int(`${name[0].toUpperCase()}${name.slice(1)} belső szögeinek összege`, (n - 2) * 180, { suffix: '°' });
      }
      // szabályos sokszögnél csak egész fokos belső szög (a hétszög kimarad)
      const [n, name] = pick(r, POLYGONS.filter(([k]) => 360 % k === 0));
      return int(`Szabályos ${name} egy belső szöge`, ((n - 2) * 180) / n, { suffix: '°' });
    },
  },
  {
    id: 'g7-int-mixed', grade: 7, title: 'Előjeles kifejezések', example: '(−3) · (−4) − 5',
    gen: (r) => {
      const a = randInt(r, -9, 9) || -4; const b = randInt(r, -9, 9) || 3; const c = randInt(r, -15, 15);
      return int(`${fmtP(a)} · ${fmtP(b)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, a * b + c);
    },
  },
];

// ---------------------------------------------------------------------------
// 8. osztály
// ---------------------------------------------------------------------------

const TRIPLES: [number, number, number][] = [
  [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29], [10, 24, 26],
];

const GRADE8: QuestionType[] = [
  {
    id: 'g8-power-rules', grade: 8, title: 'Hatványazonosságok', example: 'a⁵ · a³ = aⁿ',
    gen: (r) => {
      const m = randInt(r, 2, 9); const n = randInt(r, 2, 6);
      const pre = { prefix: 'n =' };
      switch (randInt(r, 0, 3)) {
        case 0: return int(`a${sup(m)} · a${sup(n)} = aⁿ`, m + n, pre);
        case 1: return int(`a${sup(m + n)} : a${sup(n)} = aⁿ`, m, pre);
        case 2: return int(`(a${sup(m)})${sup(n)} = aⁿ`, m * n, pre);
        default: return int(`2${sup(m)} · 2${sup(n)} = 2ⁿ`, m + n, pre);
      }
    },
  },
  {
    id: 'g8-normal-form', grade: 8, title: 'Normálalak', example: '45 000 = 4,5 · 10ⁿ',
    gen: (r) => {
      const mant = randInt(r, 11, 99) / 10; // 1,1 … 9,9
      const e = rng01(r) ? randInt(r, 2, 6) : -randInt(r, 1, 4);
      const value = Number((mant * 10 ** e).toFixed(8));
      if (rng01(r)) return int(`${fmt(value)} = ${fmt(mant)} · 10ⁿ`, e, { prefix: 'n =' });
      return int(`${fmt(mant)} · 10${sup(e)}`, value);
    },
  },
  {
    id: 'g8-substitute', grade: 8, title: 'Helyettesítési érték', example: '2a − 3, ha a = 4',
    gen: (r) => {
      const a = randInt(r, -6, 8); const b = randInt(r, -5, 6); const k = randInt(r, 2, 6);
      switch (randInt(r, 0, 2)) {
        case 0: return int(`${k}a − ${b < 0 ? fmtP(b) : b}, ha a = ${fmt(a)}`, k * a - b);
        case 1: return int(`a² + b, ha a = ${fmt(a)}, b = ${fmt(b)}`, a * a + b);
        default: return int(`${k}(a + b), ha a = ${fmt(a)}, b = ${fmt(b)}`, k * (a + b));
      }
    },
  },
  {
    id: 'g8-linear-func', grade: 8, title: 'Lineáris függvény értéke', example: 'f(x) = 2x + 1, f(3) = ?',
    gen: (r) => {
      const m = randInt(r, -5, 5) || 2; const b = randInt(r, -9, 9); const x = randInt(r, -5, 6);
      const mStr = m === 1 ? '' : m === -1 ? '−' : fmt(m);
      const bStr = b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;
      return int(`f(x) = ${mStr}x${bStr},  f(${fmt(x)}) = ?`, m * x + b);
    },
  },
  {
    id: 'g8-pythagoras', grade: 8, title: 'Pitagorasz-tétel (egész oldalak)', example: 'Befogók 6 és 8 → átfogó?',
    gen: (r) => {
      const [a, b, c] = pick(r, TRIPLES);
      if (rng01(r)) return int(`Befogók: ${a} és ${b}. Átfogó?`, c);
      return int(`Átfogó ${c}, egyik befogó ${a}. Másik befogó?`, b);
    },
  },
  {
    id: 'g8-sqrt', grade: 8, title: 'Négyzetgyökvonás', example: '√0,25',
    gen: (r) => {
      if (r() < 0.35) { const n = randInt(r, 1, 9); return int(`√${fmt((n * n) / 100)}`, n / 10); }
      if (r() < 0.5) { const n = randInt(r, 2, 9); const k = randInt(r, 2, 5); return int(`√${k * k} · √${n * n}`, k * n); }
      const n = randInt(r, 11, 30); return int(`√${n * n}`, n);
    },
  },
  {
    id: 'g8-equation', grade: 8, title: 'Egyenletek', example: '5x + 2 = 3x − 8',
    gen: (r) => {
      const x = randInt(r, -8, 10);
      const pre = { prefix: 'x =' };
      if (rng01(r)) {
        const a = randInt(r, 3, 9); const c = randInt(r, 1, a - 1); const b = randInt(r, -12, 12);
        const d = (a - c) * x + b;
        const side = (k: number, s: number) => `${k}x${s === 0 ? '' : ` ${s < 0 ? '−' : '+'} ${Math.abs(s)}`}`;
        return int(`${side(a, b)} = ${side(c, d)}`, x, pre);
      }
      const k = randInt(r, 2, 6); const b = randInt(r, -6, 6) || 2;
      return int(`${k}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)}) = ${fmt(k * (x + b))}`, x, pre);
    },
  },
];

// ---------------------------------------------------------------------------
// Katalógus
// ---------------------------------------------------------------------------

export const QUESTION_TYPES: QuestionType[] = [
  ...GRADE1, ...GRADE2, ...GRADE3, ...GRADE4, ...GRADE5, ...GRADE6, ...GRADE7, ...GRADE8,
];

export const TYPE_BY_ID: Record<string, QuestionType> = Object.fromEntries(QUESTION_TYPES.map((t) => [t.id, t]));

export const GRADES = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export function typesForGrade(grade: number): QuestionType[] {
  return QUESTION_TYPES.filter((t) => t.grade === grade);
}

/** Gyors összeállítások a beállító képernyőn. */
export interface Preset {
  id: string;
  title: string;
  desc: string;
  typeIds: string[];
}

export const PRESETS: Preset[] = [
  { id: 'times', title: 'Szorzótábla-villám', desc: 'Teljes egyszeregy és bennfoglalás', typeIds: ['g3-mult', 'g3-div'] },
  { id: 'units', title: 'Mértékegység-mix', desc: 'Hosszúság, tömeg, űrtartalom, idő', typeIds: ['g3-units', 'g4-units', 'g4-time', 'g5-units-dec'] },
  { id: 'basic-low', title: 'Alapműveletek (alsó)', desc: '100-as körben ±, kisegyszeregy', typeIds: ['g2-add100', 'g2-add2d', 'g2-mult-small', 'g2-div-small'] },
  { id: 'basic-up', title: 'Alapműveletek (felső)', desc: 'Egész és tizedes, műveleti sorrend', typeIds: ['g5-order', 'g5-dec-add', 'g6-int-ops', 'g6-dec-mult'] },
  { id: 'fractions', title: 'Törtek', desc: 'Egyszerűsítés, bővítés, műveletek', typeIds: ['g5-frac-simplify', 'g5-frac-expand', 'g5-frac-add', 'g6-frac-mult', 'g6-reciprocal'] },
];

/** A típus alapján az alapértelmezett összeállítás egy évfolyamhoz (az összes típusa). */
export function defaultTypesForGrade(grade: number): string[] {
  return typesForGrade(grade).map((t) => t.id);
}
