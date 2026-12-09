/**
 * Egyszerű LaTeX-szerű jelölés átalakítása a vektoros szedő soraivá (Inline).
 *
 * Amit ért: $…$ közötti képletek; \frac{a}{b}, \sqrt{x}, \sqrt[n]{x}, a^b, a^{…}, a_b,
 * a_{…}, a szokásos műveleti és relációjelek (\cdot, \times, \pm, \le, \ne …),
 * görög betűk, \text{…}, \left/\right. Ha a szövegben nincs $, de van benne
 * parancs vagy ^, akkor az egész szöveget „könnyített” módban értelmezi:
 * a szóközök megmaradnak, a * szorzásjel lesz. A többi szöveg érintetlen.
 */
import type { Inline, MNode } from './types';

const SYMBOLS: Record<string, string> = {
  cdot: '·', times: '×', div: ':', pm: '±', approx: '≈', le: '≤', leq: '≤', leqslant: '≤', ge: '≥', geq: '≥',
  geqslant: '≥', ne: '≠', neq: '≠', lt: '<', gt: '>', infty: '∞', in: '∈', notin: '∉', cup: '∪', cap: '∩',
  subset: '⊂', subseteq: '⊆', emptyset: '∅', varnothing: '∅', angle: '∠', perp: '⊥', parallel: '∥',
  triangle: '△', circ: '°', degree: '°', to: '→', rightarrow: '→', Rightarrow: '→', implies: '→',
  ldots: '…', cdots: '…', dots: '…', percent: '%', '%': '%', '$': '$', '{': '{', '}': '}', '&': '&', '#': '#',
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', theta: 'θ', lambda: 'λ',
  mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', varphi: 'φ', phi: 'φ', omega: 'ω', Delta: 'Δ', Omega: 'Ω',
  Pi: 'Π', Sigma: 'Σ', Gamma: 'Γ', prime: '′', mid: '|', vert: '|', lbrace: '{', rbrace: '}',
};

/** Ezek a parancsok csak a nevüket írják ki (álló betűvel), utánuk szóköz jön. */
const NAMED = new Set(['sin', 'cos', 'tan', 'tg', 'ctg', 'cot', 'log', 'lg', 'ln', 'exp', 'min', 'max', 'lim', 'det', 'mod']);
/** Tartalmukat sima szövegként adó parancsok. */
const TEXTUAL = new Set(['text', 'textrm', 'textbf', 'textit', 'mathrm', 'mathbf', 'mathit', 'operatorname', 'mbox']);
/** Tartalmukat változatlanul adó (díszítő) parancsok. */
const PASS = new Set(['overline', 'underline', 'vec', 'bar', 'hat', 'boldsymbol', 'displaystyle', 'textstyle', 'mathbb', 'mathcal', 'overrightarrow']);
const SPACES: Record<string, string> = { ',': ' ', ';': ' ', ':': ' ', '!': '', ' ': ' ', quad: '  ', qquad: '   ', '\\': '\n' };

/** Kétoldalt szóközzel szedett műveleti és relációjelek (képletben). */
const BINARY = new Set(['=', '+', '−', '·', '×', '±', '<', '>', '≤', '≥', '≈', '≠', '→', '∈', '∉', '∪', '∩', '⊂', '⊆', ':']);

class Parser {
  private i = 0;
  constructor(private readonly src: string, private readonly math: boolean) {}

  parse(): Inline {
    return tidy(this.seq(null));
  }

  private get ch() {
    return this.src[this.i];
  }

  /** Elemek a záró karakterig (vagy a szöveg végéig). */
  private seq(close: string | null): Inline {
    const out: Inline = [];
    while (this.i < this.src.length) {
      const c = this.ch;
      if (close && c === close) {
        this.i++;
        return out;
      }
      if (c === '{') {
        this.i++;
        out.push(...this.seq('}'));
      } else if (c === '}') {
        this.i++;
      } else if (c === '\\') {
        this.command(out);
      } else if ((c === '^' || c === '_') && this.scriptAllowed(out)) {
        this.i++;
        this.script(out, c === '^');
      } else if (this.math && /\s/.test(c)) {
        this.i++;
      } else if (c === '-' && (this.math || this.liteMinus())) {
        this.i++;
        this.op(out, '−');
      } else if (c === '*' && !this.math) {
        this.i++;
        this.op(out, '·');
      } else if (this.math && BINARY.has(c)) {
        this.i++;
        this.op(out, c === '*' ? '·' : c);
      } else if (this.math && c === '*') {
        this.i++;
        this.op(out, '·');
      } else if (this.math && c === ';') {
        this.i++;
        out.push('; ');
      } else {
        this.i++;
        out.push(c);
      }
    }
    return out;
  }

  /** Szöveges módban a ^ és a _ csak egy betű/szám/zárójel után jelöl kitevőt vagy indexet. */
  private scriptAllowed(out: Inline): boolean {
    if (this.math) return true;
    const next = this.src[this.i + 1];
    if (!next || next === this.ch || /\s/.test(next)) return false;
    const last = out[out.length - 1];
    if (last === undefined) return false;
    if (typeof last !== 'string') return true;
    return /[\p{L}\p{N})\]°′]$/u.test(last);
  }

  /** Szöveges módban a kötőjel mínuszjel, ha szám, szóköz vagy zárójel követi (az „x-tengely”, „5-ös” marad). */
  private liteMinus(): boolean {
    const prev = this.src[this.i - 1] ?? ' ';
    const next = this.src[this.i + 1] ?? ' ';
    if (/\p{L}/u.test(prev) && /\p{L}/u.test(next)) return false;
    return /[\d\s(\\]/.test(next) || /[\s(=]/.test(prev);
  }

  /** Műveleti jel: képletben kétoldalt szóköz, kivéve az előjelet. */
  private op(out: Inline, sym: string) {
    if (!this.math || !BINARY.has(sym)) {
      out.push(sym);
      return;
    }
    const prev = lastChar(out);
    const unary = (sym === '−' || sym === '+' || sym === '±') && (prev === '' || /[(\[{;,=<>≤≥≈≠±·×:+−]/.test(prev.trim() || '('));
    out.push(unary ? sym : ` ${sym} `);
  }

  /** Egyetlen argumentum: {…}, \parancs, vagy egy karakter (szöveges módban szám/szó vagy (…) is). */
  private arg(): Inline {
    while (this.math && this.ch !== undefined && /\s/.test(this.ch)) this.i++;
    const c = this.ch;
    if (c === undefined) return [];
    if (c === '{') {
      this.i++;
      return tidy(this.seq('}'));
    }
    if (c === '\\') {
      const out: Inline = [];
      this.command(out);
      return tidy(out);
    }
    if (c === '-' || c === '−') {
      this.i++;
      const m = /^\d+/.exec(this.src.slice(this.i));
      if (m) this.i += m[0].length;
      return ['−' + (m?.[0] ?? '')];
    }
    if (!this.math) {
      if (c === '(') {
        const end = this.src.indexOf(')', this.i);
        if (end > 0) {
          const inner = this.src.slice(this.i, end + 1);
          this.i = end + 1;
          return new Parser(inner, false).parse();
        }
      }
      const m = /^[\p{L}\p{N}]+/u.exec(this.src.slice(this.i));
      if (m) {
        this.i += m[0].length;
        return [m[0]];
      }
    }
    if (this.math && /\d/.test(c)) {
      this.i++;
      return [c];
    }
    this.i++;
    return [c];
  }

  /** Kitevő vagy alsó index a legutóbbi elemre. */
  private script(out: Inline, up: boolean) {
    const exp = this.arg();
    if (up && exp.length === 1 && (exp[0] === '°' || exp[0] === '′')) {
      out.push(exp[0]);
      return;
    }
    const base = popBase(out);
    out.push(up ? { t: 'sup', base, exp } : { t: 'sub', base, sub: exp });
  }

  private command(out: Inline) {
    this.i++; // \
    const m = /^[A-Za-z]+/.exec(this.src.slice(this.i));
    const name = m ? m[0] : this.src[this.i] ?? '';
    this.i += Math.max(name.length, 1);
    if (name in SPACES) {
      out.push(SPACES[name]);
    } else if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
      out.push({ t: 'frac', n: this.arg(), d: this.arg() });
    } else if (name === 'sqrt') {
      let index: Inline | undefined;
      if (this.ch === '[') {
        this.i++;
        index = tidy(this.seq(']'));
      }
      const node: MNode = { t: 'sqrt', of: this.arg(), ...(index?.length ? { index } : {}) };
      out.push(node);
    } else if (TEXTUAL.has(name)) {
      if (this.ch === '{') {
        const end = matchBrace(this.src, this.i);
        out.push(this.src.slice(this.i + 1, end));
        this.i = end + 1;
      }
    } else if (PASS.has(name)) {
      out.push(...this.arg());
    } else if (name === 'left' || name === 'right' || name === 'big' || name === 'Big' || name === 'bigl' || name === 'bigr') {
      if (this.ch === '.') this.i++;
      else if (this.ch === '\\') {
        // \left\{ → {
        this.i++;
        const sym = this.src[this.i] ?? '';
        this.i++;
        out.push(SYMBOLS[sym] ?? sym);
      }
    } else if (NAMED.has(name)) {
      // A határérték alsó indexe a névhez tapad, a szóköz csak utána jön.
      out.push(name);
      while (this.ch === '_' || this.ch === '^') {
        const up = this.ch === '^';
        this.i++;
        this.script(out, up);
      }
      if (this.math) out.push(' ');
    } else if (name in SYMBOLS) {
      this.op(out, SYMBOLS[name]);
    } else {
      out.push(name);
    }
  }
}

function matchBrace(src: string, open: number): number {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}' && --depth === 0) return i;
  }
  return src.length;
}

function lastChar(out: Inline): string {
  for (let k = out.length - 1; k >= 0; k--) {
    const n = out[k];
    if (typeof n !== 'string') return 'x';
    if (n.length) return n[n.length - 1];
  }
  return '';
}

/** A hatvány alapja: az utolsó képletelem, vagy a szöveg utolsó (nem szóköz) karaktere. */
function popBase(out: Inline): Inline {
  const last = out[out.length - 1];
  if (last === undefined) return [];
  if (typeof last !== 'string') {
    out.pop();
    return [last];
  }
  // Zárójeles alap: a ( … ) egyben marad, hogy a kitevő ne törjön el tőle.
  if (last.endsWith(')')) {
    let depth = 0;
    for (let k = out.length - 1; k >= 0; k--) {
      const n = out[k];
      if (typeof n !== 'string') continue;
      for (let j = n.length - 1; j >= 0; j--) {
        if (n[j] === ')') depth++;
        else if (n[j] === '(' && --depth === 0) {
          const base: Inline = [n.slice(j), ...out.slice(k + 1)];
          out.splice(k, out.length - k, ...(j > 0 ? [n.slice(0, j)] : []));
          return tidy(base);
        }
      }
    }
  }
  out[out.length - 1] = last.slice(0, -1);
  if (!out[out.length - 1]) out.pop();
  return [last[last.length - 1]];
}

/** Szomszédos szövegek összevonása, a dupla szóközök egyesítése. */
function tidy(nodes: Inline): Inline {
  const out: Inline = [];
  for (const n of nodes) {
    const prev = out[out.length - 1];
    if (typeof n === 'string' && typeof prev === 'string') out[out.length - 1] = prev + n;
    else out.push(n);
  }
  return out
    .map((n) => (typeof n === 'string' ? n.replace(/ {2,}(?=\S)/g, (s) => (s.length > 2 ? s : ' ')) : n))
    .filter((n) => n !== '');
}

/** Van-e a szövegben értelmezendő jelölés ($…$, \parancs vagy ^). */
export function hasMathMarkup(text: string): boolean {
  return /\$[^$]+\$|\\[A-Za-z]|[\p{L}\p{N})]\^|[\p{L}\p{N})]_[\p{L}\p{N}{]/u.test(text);
}

/** Egy szöveg (benne $…$ képletekkel vagy LaTeX-szerű jelöléssel) a szedő sorává alakítva. */
export function parseMathText(text: string): Inline {
  if (!text) return [];
  const src = text.replace(/\r\n?/g, '\n').replace(/\f/g, '\\f');
  if (/\$[^$]+\$/.test(src)) {
    const out: Inline = [];
    for (const part of src.split(/(\$[^$]+\$)/g)) {
      if (!part) continue;
      if (part.length > 2 && part.startsWith('$') && part.endsWith('$')) out.push(...new Parser(part.slice(1, -1), true).parse());
      else out.push(part);
    }
    return tidy(out);
  }
  if (hasMathMarkup(src)) return new Parser(src, false).parse();
  return [src];
}
