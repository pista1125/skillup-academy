/**
 * Számkirakó – pontos törtszámolás és kifejezésfák.
 *
 * Egy kifejezés-csomópont a megjelenítendő alakot (minimális zárójelezéssel), a kanonikus alakot
 * (a „különböző megoldás” eldöntéséhez: az összeadás és a szorzás tagjai sorba rendezve) és a pontos
 * értéket hordozza.
 */

export interface Frac {
  n: number;
  d: number;
}

const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

export function frac(n: number, d = 1): Frac {
  if (d === 0) throw new Error('nulla nevező');
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

export const fracEq = (a: Frac, b: Frac) => a.n === b.n && a.d === b.d;
export const fracKey = (a: Frac) => `${a.n}/${a.d}`;
export const fracNum = (a: Frac) => a.n / a.d;
export const isInt = (a: Frac) => a.d === 1;

export type Op = '+' | '-' | '*' | '/';

export function applyOp(op: Op, a: Frac, b: Frac): Frac | null {
  switch (op) {
    case '+':
      return frac(a.n * b.d + b.n * a.d, a.d * b.d);
    case '-':
      return frac(a.n * b.d - b.n * a.d, a.d * b.d);
    case '*':
      return frac(a.n * b.n, a.d * b.d);
    case '/':
      return b.n === 0 ? null : frac(a.n * b.d, a.d * b.n);
  }
}

/** Szám megjelenítése: egész, „3/4” (a MathText emeletes törtként rajzolja), negatívnál „−”. */
export function fracText(a: Frac): string {
  const sign = a.n < 0 ? '−' : '';
  const n = Math.abs(a.n);
  return a.d === 1 ? `${sign}${n}` : `${sign}${n}/${a.d}`;
}

export interface Node {
  value: Frac;
  /** Megjelenítés: „(8 − 3) · 7 + 2”. */
  text: string;
  /** Kanonikus alak (egyenlő ⇔ ugyanaz a megoldás). */
  canon: string;
  /** Precedencia: 3 = szám, 2 = szorzás/osztás, 1 = összeadás/kivonás. */
  prec: number;
  /** Felhasznált kártyák bitmaszkja. */
  mask: number;
  /** Összeadásnál/szorzásnál a „kilapított” tagok kanonikus alakjai. */
  flat?: { op: '+' | '*'; parts: string[] };
}

const OP_TEXT: Record<Op, string> = { '+': '+', '-': '−', '*': '·', '/': ':' };
const OP_PREC: Record<Op, number> = { '+': 1, '-': 1, '*': 2, '/': 2 };

export function leaf(value: Frac, index: number): Node {
  const t = fracText(value);
  return { value, text: value.n < 0 ? `(${t})` : t, canon: `#${fracKey(value)}`, prec: 3, mask: 1 << index };
}

/** Két részkifejezés összekapcsolása (érték nélkül null: nullával osztás). */
export function combine(op: Op, a: Node, b: Node): Node | null {
  const value = applyOp(op, a.value, b.value);
  if (!value) return null;
  const p = OP_PREC[op];
  const lt = a.prec < p ? `(${a.text})` : a.text;
  const rt = b.prec < p || (b.prec === p && (op === '-' || op === '/')) ? `(${b.text})` : b.text;
  const text = `${lt} ${OP_TEXT[op]} ${rt}`;
  let canon: string;
  let flat: Node['flat'];
  if (op === '+' || op === '*') {
    const parts = [...(a.flat?.op === op ? a.flat.parts : [a.canon]), ...(b.flat?.op === op ? b.flat.parts : [b.canon])].sort();
    flat = { op, parts };
    canon = `${op}[${parts.join(',')}]`;
  } else {
    canon = `${op}(${a.canon},${b.canon})`;
  }
  return { value, text, canon, prec: p, mask: a.mask | b.mask, flat };
}

// ---------------------------------------------------------------------------
// A diák által kirakott kifejezés (kártyák, műveleti jelek, zárójelek)
// ---------------------------------------------------------------------------

export type Token = { t: 'card'; i: number } | { t: 'op'; op: Op } | { t: '(' } | { t: ')' };

export type ParseResult =
  | { ok: true; node: Node }
  | { ok: false; reason: 'empty' | 'incomplete' | 'syntax' | 'div0' };

/** Rekurzív leszálló elemzés: kifejezés := tag ((+|−) tag)*, tag := tényező ((·|:) tényező)*. */
export function parseTokens(tokens: Token[], cards: Frac[]): ParseResult {
  if (tokens.length === 0) return { ok: false, reason: 'empty' };
  let pos = 0;
  let div0 = false;
  const peek = () => tokens[pos];

  function factor(): Node | null {
    const tk = peek();
    if (!tk) return null;
    if (tk.t === 'card') {
      pos++;
      return leaf(cards[tk.i], tk.i);
    }
    if (tk.t === '(') {
      pos++;
      const e = expr();
      if (!e || peek()?.t !== ')') return null;
      pos++;
      return e;
    }
    return null;
  }
  function term(): Node | null {
    let left = factor();
    while (left && peek()?.t === 'op' && ((peek() as { op: Op }).op === '*' || (peek() as { op: Op }).op === '/')) {
      const op = (tokens[pos++] as { op: Op }).op;
      const right = factor();
      if (!right) return null;
      const c = combine(op, left, right);
      if (!c) {
        div0 = true;
        return null;
      }
      left = c;
    }
    return left;
  }
  function expr(): Node | null {
    let left = term();
    while (left && peek()?.t === 'op' && ((peek() as { op: Op }).op === '+' || (peek() as { op: Op }).op === '-')) {
      const op = (tokens[pos++] as { op: Op }).op;
      const right = term();
      if (!right) return null;
      left = combine(op, left, right);
    }
    return left;
  }

  const node = expr();
  if (div0) return { ok: false, reason: 'div0' };
  if (node && pos === tokens.length) return { ok: true, node };
  // nem teljes: nyitott zárójel vagy műveleti jelre végződik
  const last = tokens[tokens.length - 1];
  const open = tokens.filter((t) => t.t === '(').length - tokens.filter((t) => t.t === ')').length;
  if (last.t === 'op' || last.t === '(' || open > 0) return { ok: false, reason: 'incomplete' };
  return { ok: false, reason: 'syntax' };
}

/** Szabad-e a következő token (a gombok engedélyezéséhez). */
export function canAppend(tokens: Token[], next: Token): boolean {
  const last = tokens[tokens.length - 1];
  const afterOperand = last && (last.t === 'card' || last.t === ')');
  const open = tokens.filter((t) => t.t === '(').length - tokens.filter((t) => t.t === ')').length;
  switch (next.t) {
    case 'card':
      return !afterOperand && !tokens.some((t) => t.t === 'card' && t.i === next.i);
    case '(':
      return !afterOperand;
    case ')':
      return !!afterOperand && open > 0;
    case 'op':
      return !!afterOperand;
  }
}
