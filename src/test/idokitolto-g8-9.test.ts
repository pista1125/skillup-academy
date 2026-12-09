/**
 * Időkitöltő – 8. és 9. osztályos feladattípusok ellenőrzése: minden típusra legalább
 * 250 generált feladaton a megoldás helyessége és az ábrák következetessége.
 */
import { describe, expect, it } from 'vitest';
import type { Inline, MNode } from '@/lib/vectorPdf/types';
import { inlineToText } from '@/lib/vectorPdf/inline';
import type { Figure, PolygonFigure, Task, TaskType } from '@/components/math/tools/idokitolto/engine/types';
import { GRADE8, SOL } from '@/components/math/tools/idokitolto/engine/grade8';
import { GRADE9 } from '@/components/math/tools/idokitolto/engine/grade9';
import { taskStream } from '@/components/math/tools/idokitolto/engine/catalog';
import { gcd, makeRng } from '@/components/math/tools/idokitolto/engine/util';

// ─── Kifejezés-kiértékelő a lapon látható alakból ─────────────────────────
type Tok = { k: 'n'; v: number } | { k: 'id'; v: string } | { k: 'op'; v: string };
const OPS: Record<string, string> = {
  '−': '-', '-': '-', '+': '+', '·': '*', ':': '/', '/': '/', '(': '(', ')': ')', '|': '|', '²': '²', '³': '³', '!': '!', '√': '√',
};

function lex(s: string, out: Tok[]) {
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === ' ') { i++; continue; }
    if (/\d/.test(ch)) {
      let j = i;
      let str = '';
      while (j < s.length) {
        if (/\d/.test(s[j])) { str += s[j++]; continue; }
        if (s[j] === ',' && /\d/.test(s[j + 1] ?? '')) { str += '.'; j++; continue; }
        if (s[j] === ' ' && !str.includes('.') && /^\d{3}(?!\d)/.test(s.slice(j + 1))) { j++; continue; }
        break;
      }
      out.push({ k: 'n', v: Number(str) });
      i = j;
      continue;
    }
    if (/[a-zπ]/.test(ch)) { out.push({ k: 'id', v: ch }); i++; continue; }
    if (OPS[ch]) { out.push({ k: 'op', v: OPS[ch] }); i++; continue; }
    throw new Error(`ismeretlen jel: „${ch}” itt: ${s}`);
  }
}

const op = (v: string): Tok => ({ k: 'op', v });
function toks(nodes: Inline, out: Tok[] = []): Tok[] {
  for (const n of nodes) {
    if (typeof n === 'string') lex(n, out);
    else if (n.t === 'frac') { out.push(op('('), op('(')); toks(n.n, out); out.push(op(')'), op('/'), op('(')); toks(n.d, out); out.push(op(')'), op(')')); }
    else if (n.t === 'sup') { out.push(op('('), op('(')); toks(n.base, out); out.push(op(')'), op('^'), op('(')); toks(n.exp, out); out.push(op(')'), op(')')); }
    else if (n.t === 'sub') out.push({ k: 'id', v: `${inlineToText(n.base)}_${inlineToText(n.sub)}` });
    else if (n.t === 'sqrt') { out.push(op('√'), op('(')); toks(n.of, out); out.push(op(')')); }
    else throw new Error('kitöltendő hely a kifejezésben');
  }
  return out;
}

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

function evaluate(nodes: Inline | string, vars: Record<string, number> = {}): number {
  const t = toks(typeof nodes === 'string' ? [nodes] : nodes);
  let i = 0;
  let abs = 0;
  const is = (v: string) => t[i]?.k === 'op' && t[i].v === v;
  const expect_ = (v: string) => { if (!is(v)) throw new Error(`hiányzik: ${v}`); i++; };
  const expr = (): number => {
    let v = mul();
    while (is('+') || is('-')) { const o = (t[i++] as { v: string }).v; const r = mul(); v = o === '+' ? v + r : v - r; }
    return v;
  };
  const mul = (): number => {
    let v = unary();
    while (is('*') || is('/')) { const o = (t[i++] as { v: string }).v; const r = unary(); v = o === '*' ? v * r : v / r; }
    return v;
  };
  const unary = (): number => (is('-') ? (i++, -unary()) : is('+') ? (i++, unary()) : implicit());
  const starts = () => {
    const k = t[i];
    if (!k) return false;
    if (k.k !== 'op') return true;
    return k.v === '(' || k.v === '√' || (k.v === '|' && abs === 0);
  };
  const implicit = (): number => { let v = power(); while (starts()) v *= power(); return v; };
  const postfix = (v: number): number => {
    for (;;) {
      if (is('²')) { i++; v = v * v; } else if (is('³')) { i++; v = v ** 3; } else if (is('!')) { i++; v = fact(v); } else return v;
    }
  };
  const power = (): number => {
    let v = postfix(primary());
    if (is('^')) { i++; v = Math.pow(v, postfix(primary())); }
    return v;
  };
  const primary = (): number => {
    const k = t[i++];
    if (!k) throw new Error('váratlan vége');
    if (k.k === 'n') return k.v;
    if (k.k === 'id') {
      if (k.v === 'π') return Math.PI;
      if (!(k.v in vars)) throw new Error(`ismeretlen betű: ${k.v}`);
      return vars[k.v];
    }
    if (k.v === '(') { const v = expr(); expect_(')'); return v; }
    if (k.v === '|') { abs++; const v = expr(); expect_('|'); abs--; return Math.abs(v); }
    if (k.v === '√') return Math.sqrt(primary());
    throw new Error(`váratlan jel: ${k.v}`);
  };
  const v = expr();
  if (i !== t.length) throw new Error(`fölösleges jelek: ${inlineToText(typeof nodes === 'string' ? [nodes] : nodes)}`);
  return v;
}

/** A kitöltendő helyekre a megoldás kerül. */
function fill(nodes: Inline, ans: Inline): Inline {
  return nodes.flatMap((n): MNode[] => {
    if (typeof n === 'string') return [n];
    if (n.t === 'blank') return ans;
    if (n.t === 'frac') return [{ ...n, n: fill(n.n, ans), d: fill(n.d, ans) }];
    if (n.t === 'sup') return [{ ...n, base: fill(n.base, ans), exp: fill(n.exp, ans) }];
    if (n.t === 'sqrt') return [{ ...n, of: fill(n.of, ans) }];
    return [n];
  });
}

function splitEq(nodes: Inline): Inline[] {
  const parts: Inline[] = [[]];
  for (const n of nodes) {
    if (n === ' = ') parts.push([]);
    else parts[parts.length - 1].push(n);
  }
  return parts;
}

const N = (s: string) => Number(s.trim().replace(/−/g, '-').replace(/\s/g, '').replace(',', '.'));
const text = (x: Inline) => inlineToText(x);
const close = (a: number, b: number, msg: string) => expect(Math.abs(a - b), msg).toBeLessThanOrEqual(1e-7 * Math.max(1, Math.abs(a), Math.abs(b)));

// ─── Ellenőrzők ───────────────────────────────────────────────────────────
const VAR_SETS = [
  { x: 1.37, y: -0.83, a: 1.21, b: 0.67, p: 1.13, q: -1.41, m: 0.91, n: 1.53 },
  { x: -1.29, y: 1.71, a: 0.77, b: 1.43, p: -0.61, q: 0.89, m: 1.27, n: 0.73 },
  { x: 0.58, y: 2.19, a: 1.62, b: -1.08, p: 0.94, q: 1.66, m: -0.52, n: 1.18 },
];

/** A megoldást a helyére írva minden ' = '-vel elválasztott oldal egyenlő (azonosság). */
function identity(task: Task) {
  const parts = splitEq(fill(task.body, task.answer));
  expect(parts.length, text(task.body)).toBeGreaterThanOrEqual(2);
  for (const vars of VAR_SETS) {
    const vals = parts.map((p) => evaluate(p, vars));
    for (const v of vals.slice(1)) close(vals[0], v, `${text(task.body)} → ${text(task.answer)}`);
  }
}

function equationCheck(task: Task) {
  const idx = task.body.indexOf(SOL);
  expect(idx).toBeGreaterThan(0);
  const [l, r] = splitEq(task.body.slice(0, idx));
  const x = N(text(task.answer).replace('x = ', ''));
  close(evaluate(l, { x }), evaluate(r, { x }), `${text(task.body)} → ${text(task.answer)}`);
  // egyértelmű megoldás: x + 1-re már nem teljesül
  expect(Math.abs(evaluate(l, { x: x + 1 }) - evaluate(r, { x: x + 1 }))).toBeGreaterThan(1e-9);
}

const cmp = (a: number, o: string, b: number) => (o === '<' ? a < b : o === '>' ? a > b : o === '≤' ? a <= b + 1e-12 : a >= b - 1e-12);

function fnValue(task: Task) {
  const m = text(task.body).match(/^[fgh]\(x\) = (.*),\s+[fgh]\((.+)\) = ___$/);
  expect(m, text(task.body)).toBeTruthy();
  close(evaluate(m![1], { x: N(m![2]) }), N(text(task.answer)), text(task.body));
}

const interior = (pts: [number, number][], i: number) => {
  const n = pts.length;
  const [v, p, q] = [pts[i], pts[(i - 1 + n) % n], pts[(i + 1) % n]];
  const u = [p[0] - v[0], p[1] - v[1]];
  const w = [q[0] - v[0], q[1] - v[1]];
  return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1]))) * 180) / Math.PI;
};

/** A szögfeliratok a rajzon valódi szögek; az ismeretlen (görög betű) a megoldás. */
function polygonAngles(task: Task) {
  const f = task.figure as PolygonFigure;
  expect(f.kind).toBe('polygon');
  const ans = text(task.answer).match(/^([αβγδ]) = (\d+)°$/);
  expect(ans).toBeTruthy();
  let sawUnknown = false;
  for (const a of f.angles ?? []) {
    const deg = interior(f.pts, a.i);
    if (a.right) { expect(deg).toBeCloseTo(90, 6); continue; }
    const label = text(a.text ?? []);
    if (/^\d+°$/.test(label)) expect(deg, label).toBeCloseTo(parseInt(label, 10), 6);
    else { expect(label).toBe(ans![1]); expect(deg).toBeCloseTo(Number(ans![2]), 6); sawUnknown = true; }
  }
  expect(sawUnknown).toBe(true);
  const sum = f.pts.reduce((s, _, i) => s + interior(f.pts, i), 0);
  expect(sum).toBeCloseTo((f.pts.length - 2) * 180, 6);
}

/** Számos oldalfelirat = a rajzolt oldalhossz; a betűs oldal hossza a megoldás. */
function sideLabels(task: Task) {
  const f = task.figure as PolygonFigure;
  const n = f.pts.length;
  const len = (i: number) => Math.hypot(f.pts[(i + 1) % n][0] - f.pts[i][0], f.pts[(i + 1) % n][1] - f.pts[i][1]);
  const ansVal = N(text(task.answer).replace(/^\w = /, '').replace(/ \w+$/, ''));
  for (const s of f.sides ?? []) {
    const label = text(s.text);
    if (/^[\d,]+ \w+$/.test(label)) close(len(s.i), N(label.split(' ')[0]), label);
    else close(len(s.i), ansVal, `${label}: ${text(task.answer)}`);
  }
}

function inWindow(f: Figure) {
  if (f.kind !== 'coords') return;
  expect(f.x[1] - f.x[0]).toBeLessThanOrEqual(10);
  expect(f.y[1] - f.y[0]).toBeLessThanOrEqual(8);
  const pts = [...(f.points ?? []).map((p) => [p.x, p.y]), ...(f.segments ?? []).flatMap((s) => [s.a, s.b])];
  for (const [x, y] of pts) {
    expect(x).toBeGreaterThanOrEqual(f.x[0]); expect(x).toBeLessThanOrEqual(f.x[1]);
    expect(y).toBeGreaterThanOrEqual(f.y[0]); expect(y).toBeLessThanOrEqual(f.y[1]);
  }
  for (const l of f.lines ?? []) {
    // az egyenes látható szakasza legalább 2 egység hosszú
    const xs: number[] = [];
    for (let x = f.x[0]; x <= f.x[1] + 1e-9; x += 0.05) { const y = l.m * x + l.b; if (y >= f.y[0] && y <= f.y[1]) xs.push(x); }
    expect(xs.length > 0 && Math.max(...xs) - Math.min(...xs) >= 2).toBe(true);
  }
}

function zerosOn(fn: (x: number) => number): number[] {
  const out: number[] = [];
  for (let k = -80; k <= 80; k++) if (Math.abs(fn(k / 2)) < 1e-9) out.push(k / 2);
  return out;
}

const solutionList = (s: string) => (s === 'nincs megoldás' ? [] : s.split(/ vagy | és /).map((p) => N(p.replace('x = ', ''))));

const DICE: Record<string, (d: number) => boolean> = {
  paros: (d) => d % 2 === 0, paratlan: (d) => d % 2 === 1, hatos: (d) => d === 6, egyes: (d) => d === 1,
  prim: (d) => [2, 3, 5].includes(d), nagyobb4: (d) => d > 4, oszt3: (d) => d % 3 === 0,
  legalabb2: (d) => d >= 2, legfeljebb4: (d) => d <= 4, kisebb3: (d) => d < 3,
};

const simplified = (x: Inline) => {
  for (const n of x) if (typeof n !== 'string' && n.t === 'frac') expect(gcd(N(text(n.n)), N(text(n.d)))).toBe(1);
};

const CHECKS: Record<string, (t: Task) => void> = {
  // ─── 8. osztály ───
  'w8-osszevonas': identity, 'w8-zarojel': identity, 'w8-kiemeles': identity, 'w8-nevezetes': identity,
  'w8-egytagu': identity, 'w8-hatvany-ertek': (t) => { identity(t); simplified(t.answer); }, 'w8-hatvany-azonossag': identity,
  'w8-hatvany-szam': identity, 'w8-normalalak': (t) => {
    identity(t);
    const m = N(text(t.answer).split(' · ')[0]);
    expect(m >= 1 && m < 10).toBe(true);
  },
  'w8-normalalakbol': identity, 'w8-negyzet': identity, 'w8-gyok': identity, 'w8-gyok-muvelet': identity,
  'w8-helyettesites': (t) => {
    const cond = text([t.body[t.body.length - 1]]);
    const vars = Object.fromEntries([...cond.matchAll(/([xy]) = ([^,]+)/g)].map((m) => [m[1], N(m[2])]));
    const [l, r] = splitEq(fill(t.body.slice(0, -1), t.answer));
    close(evaluate(l, vars), evaluate(r, vars), text(t.body));
  },
  'w8-gyok-becsles': (t) => {
    const m = text(t.answer).match(/^(\d+) < √\((\d+)\) < (\d+)$/)!;
    const [k, n, k1] = [Number(m[1]), Number(m[2]), Number(m[3])];
    expect(k1).toBe(k + 1);
    expect(k * k < n && n < k1 * k1).toBe(true);
  },
  'w8-egyenlet-egyszeru': equationCheck, 'w8-egyenlet-ketoldali': equationCheck, 'w8-egyenlet-zarojel': equationCheck, 'w8-egyenlet-tortes': equationCheck,
  'w8-egyenlotlenseg': (t) => {
    const [, lhs, o, rhs] = text([t.body[0]]).match(/^(.*) (<|>|≤|≥) (\S+)$/)!;
    const [, ao, av] = text(t.answer).match(/^x (<|>|≤|≥) (\S+)$/)!;
    for (let k = -40; k <= 40; k++) {
      const x = k / 2;
      expect(cmp(evaluate(lhs, { x }), o, N(rhs)), `${text(t.body)} x=${x}`).toBe(cmp(x, ao, N(av)));
    }
  },
  'w8-fv-helyettesites': fnValue,
  'w8-linfv-leolvasas': (t) => {
    const f = t.figure!;
    if (f.kind !== 'coords') throw new Error('koordináta-rendszer kell');
    inWindow(f);
    const [, m, b] = text(t.answer).match(/^m = (.+),\s+b = (.+)$/)!;
    close(evaluate(m), f.lines![0].m, text(t.answer));
    close(N(b), f.lines![0].b, text(t.answer));
  },
  'w8-linfv-pont': (t) => {
    const [, rule, px, py] = text(t.body).match(/^f\(x\) = (.*);  P\((.+); (.+)\) rajta van\? ___$/)!;
    const on = Math.abs(evaluate(rule, { x: N(px) }) - N(py)) < 1e-9;
    expect(text(t.answer)).toBe(on ? 'igen' : 'nem');
  },
  'w8-aranyossag': (t) => {
    const k = t.key.split('|');
    const ans = N(text(t.answer).replace(/ (Ft|nap|óra)$/, ''));
    if (k[0] === 'e') expect(ans).toBe(Number(k[4]) * Number(k[2]));
    else if (k[0] === 'f') expect(ans * Number(k[2])).toBe(Number(k[3]));
    else expect(ans * Number(k[2])).toBe(Number(k[1]) * Number(k[3]));
    expect(Number.isInteger(ans)).toBe(true);
  },
  'w8-sorozat-kovetkezo': (t) => {
    const xs = text([t.body[0]]).replace(/; $/, '').split('; ').map(N);
    const ans = N(text(t.answer));
    const d = xs.slice(1).map((v, i) => v - xs[i]);
    if (d.every((v) => v === d[0])) expect(ans).toBe(xs[3] + d[0]);
    else {
      const q = xs[1] / xs[0];
      xs.slice(1).forEach((v, i) => expect(v).toBe(xs[i] * q));
      expect(ans).toBe(xs[3] * q);
    }
  },
  'w8-sorozat-nedik': (t) => {
    const [, a1, d, n] = text(t.body).match(/^a_1 = (.+),  d = (.+),  a_(\d+) = ___$/)!;
    expect(N(text(t.answer))).toBe(N(a1) + (Number(n) - 1) * N(d));
  },
  'w8-sorozat-keplet': (t) => {
    const [, rule, k] = text(t.body).match(/^a_n = (.+),  a_(\d+) = ___$/)!;
    expect(N(text(t.answer))).toBe(evaluate(rule, { n: Number(k) }));
  },
  'w8-atlag': (t) => {
    const [, list, kind] = text(t.body).match(/^(.+) (átlaga|mediánja|módusza): ___$/)!;
    const xs = list.split('; ').map(N);
    const ans = N(text(t.answer));
    if (kind === 'átlaga') expect(ans * xs.length).toBe(xs.reduce((s, v) => s + v, 0));
    else if (kind === 'mediánja') expect(ans).toBe([...xs].sort((a, b) => a - b)[(xs.length - 1) / 2]);
    else {
      const cnt = (v: number) => xs.filter((x) => x === v).length;
      expect(xs.every((v) => v === ans || cnt(v) < cnt(ans))).toBe(true);
    }
  },
  'w8-valoszinuseg': (t) => {
    const k = t.key.split('|');
    let expected: number;
    if (k[0] === 'k') expected = [1, 2, 3, 4, 5, 6].filter(DICE[k[1]]).length / 6;
    else if (k[0] === 'g') expected = (k[3] === '1' ? Number(k[1]) : Number(k[2])) / (Number(k[1]) + Number(k[2]));
    else {
      const n = Number(k[2]);
      const div = { paros: 2, oszt3: 3, oszt5: 5 }[k[1]]!;
      expected = Array.from({ length: n }, (_, i) => i + 1).filter((v) => v % div === 0).length / n;
    }
    close(evaluate(t.answer), expected, text(t.body));
    simplified(t.answer);
  },
  'w8-pitagorasz-atfogo': (t) => { sideLabels(t); polygonRight(t); },
  'w8-pitagorasz-befogo': (t) => { sideLabels(t); polygonRight(t); },
  'w8-pitagorasz-megforditas': (t) => {
    const [, list] = text(t.body).match(/^Oldalak: (.+) cm\. Derékszögű\? ___$/)!;
    const [a, b, c] = list.split('; ').map(N).sort((p, q) => p - q);
    expect(a + b).toBeGreaterThan(c);
    expect(text(t.answer)).toBe(Math.abs(a * a + b * b - c * c) < 1e-9 ? 'igen' : 'nem');
  },
  'w8-teglalap-atlo': (t) => {
    sideLabels(t);
    polygonRight(t);
    const f = t.figure as PolygonFigure;
    const e = f.extra![0];
    close(Math.hypot(e.to[0] - e.from[0], e.to[1] - e.from[1]), N(text(t.answer).split(' ')[2]), text(t.answer));
  },
  'w8-hasonlosag': (t) => {
    const [form, l, v] = t.key.split('|').map(Number);
    const ans = N(text(t.answer).split(' = ')[1].split(' ')[0]);
    close(ans, v * (form === 2 ? l * l : l), t.key);
  },
  'w8-kocka': (t) => {
    const [, a, kind] = text(t.body).match(/^Kocka, a = (\d+) \w+\.  (A|V) = ___/)!;
    const ans = N(text(t.answer).split(' ')[2]);
    expect(ans).toBe(kind === 'A' ? 6 * Number(a) ** 2 : Number(a) ** 3);
  },
  'w8-teglatest': (t) => {
    const [, a, b, c, kind] = text(t.body).match(/^Téglatest: (\d+) × (\d+) × (\d+) \w+\.  (A|V) = ___/)!.map((x) => (/^\d+$/.test(x) ? Number(x) : x)) as [string, number, number, number, string];
    const ans = N(text(t.answer).split(' ')[2]);
    expect(ans).toBe(kind === 'A' ? 2 * (a * b + b * c + a * c) : a * b * c);
  },
  'w8-henger': (t) => {
    const [, r, m, kind] = text(t.body).match(/^Henger: r = (\d+) cm, m = (\d+) cm\.  (V|A) = ___/)!;
    const [, k, approx] = text(t.answer).match(/= (\d+)π \S+ ≈ (.+) \S+$/)!;
    const [R, M] = [Number(r), Number(m)];
    expect(Number(k)).toBe(kind === 'V' ? R * R * M : 2 * R * (R + M));
    expect(Math.abs(N(approx) - Number(k) * Math.PI)).toBeLessThanOrEqual(0.05 + 1e-9);
  },

  // ─── 9. osztály ───
  'w9-halmaz-muvelet': (t) => {
    const [, a, b, label] = text(t.body).match(/^A = \{(.*)\}, B = \{(.*)\}\. (.*) ___$/)!;
    const A = a.split('; ').map(Number);
    const B = b.split('; ').map(Number);
    const res = label === 'Metszetük:' ? A.filter((x) => B.includes(x))
      : label === 'Uniójuk:' ? [...new Set([...A, ...B])].sort((p, q) => p - q)
        : label.startsWith('A') ? A.filter((x) => !B.includes(x)) : B.filter((x) => !A.includes(x));
    expect(res.length).toBeGreaterThan(0);
    expect(text(t.answer)).toBe(`{${res.join('; ')}}`);
  },
  'w9-halmaz-elemszam': (t) => {
    const k = t.key.split('|');
    const ans = N(text(t.answer));
    const [form] = [Number(k[0])];
    if (form === 0) expect(ans).toBe(Number(k[1]) + Number(k[2]) - Number(k[3]));
    else if (form === 1) expect(ans).toBe(Number(k[1]) - Number(k[3]));
    else expect(ans).toBe(Number(k[1]) - (Number(k[2]) + Number(k[3]) - Number(k[4])));
    expect(ans).toBeGreaterThanOrEqual(0);
  },
  'w9-faktorialis': identity,
  'w9-sorbarendezes': (t) => {
    const k = t.key.split('|').map(Number);
    const ans = N(text(t.answer).replace(/ (féle|öltözet)$/, ''));
    const expected = [fact(k[1]), k[1] * (k[1] - 1) * (k[1] - 2), k[1] * (k[1] - 1), k[2] ** k[1], k[1] * k[2]][k[0]];
    expect(ans).toBe(expected);
  },
  'w9-szamhalmaz': (t) => {
    const idx = t.body.indexOf('   →   ');
    const item = t.body.slice(0, idx);
    const v = evaluate(item);
    const shown = text(item);
    const expected = Math.abs(v - Math.round(v)) < 1e-9 ? (v >= -1e-9 ? 'természetes' : 'egész')
      : /π|√/.test(shown) ? 'irracionális' : 'racionális';
    expect(text(t.answer), shown).toBe(expected);
  },
  'w9-hatvany-negativ': (t) => { identity(t); simplified(t.answer); },
  'w9-hatvany-azonossag': identity,
  'w9-normalalak': identity,
  'w9-normalalak-muvelet': (t) => {
    identity(t);
    const m = N(text(t.answer).split(' · ')[0]);
    expect(m >= 1 && m < 10).toBe(true);
  },
  'w9-nevezetes': identity, 'w9-szorzatta': identity, 'w9-algebrai-tort': identity,
  'w9-egyenlet': equationCheck, 'w9-egyenlet-tortes': equationCheck,
  'w9-egyenletrendszer': (t) => {
    const [, e1, e2] = text(t.body).match(/^(.*);   (.*)    x = ___, y = ___$/)!;
    const [, x, y] = text(t.answer).match(/^x = (.+), y = (.+)$/)!;
    const sides = (e: string) => e.split(' = ');
    const f = (e: string, vx: number, vy: number) => evaluate(sides(e)[0], { x: vx, y: vy }) - evaluate(sides(e)[1]);
    expect(f(e1, N(x), N(y))).toBeCloseTo(0, 9);
    expect(f(e2, N(x), N(y))).toBeCloseTo(0, 9);
    const coef = (e: string) => [f(e, 1, 0) - f(e, 0, 0), f(e, 0, 1) - f(e, 0, 0)];
    const [a1, b1] = coef(e1);
    const [a2, b2] = coef(e2);
    expect(Math.abs(a1 * b2 - a2 * b1)).toBeGreaterThan(1e-9);
  },
  'w9-abszolut-egyenlet': (t) => {
    const [l, r] = splitEq(t.body.slice(0, -2));
    const zeros = zerosOn((x) => evaluate(l, { x }) - evaluate(r, { x }));
    expect(solutionList(text(t.answer))).toEqual(zeros);
  },
  'w9-fv-helyettesites': fnValue,
  'w9-zerushely': (t) => {
    const [, rule] = text(t.body).match(/^f\(x\) = (.*),  zérushely: ___$/)!;
    expect(solutionList(text(t.answer))).toEqual(zerosOn((x) => evaluate(rule, { x })));
  },
  'w9-linfv-leolvasas': (t) => {
    const f = t.figure!;
    if (f.kind !== 'coords') throw new Error('koordináta-rendszer kell');
    inWindow(f);
    const rule = t.answer.slice(1);
    expect(t.answer[0]).toBe('f(x) = ');
    for (const x of [-2, 0, 1, 3]) close(evaluate(rule, { x }), f.lines![0].m * x + f.lines![0].b, text(t.answer));
  },
  'w9-absfv-leolvasas': (t) => {
    const f = t.figure!;
    if (f.kind !== 'coords') throw new Error('koordináta-rendszer kell');
    inWindow(f);
    const rule = text(t.answer).replace('f(x) = ', '');
    for (const s of f.segments!) for (const [x, y] of [s.a, s.b]) close(evaluate(rule, { x }), y, text(t.answer));
    expect(f.segments!.every((s) => Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) >= 2)).toBe(true);
  },
  'w9-ertekkeszlet': (t) => {
    const body = text(t.body);
    const ans = text(t.answer);
    const interval = body.match(/^f\(x\) = (.*), ha (.+) ≤ x ≤ (.+)\. Értékkészlet: ___$/);
    if (interval) {
      const ys: number[] = [];
      for (let x = N(interval[2]); x <= N(interval[3]) + 1e-9; x += 0.01) ys.push(evaluate(interval[1], { x }));
      const [, lo, hi] = ans.match(/^\[(.+); (.+)\]$/)!;
      expect(Math.min(...ys)).toBeCloseTo(N(lo), 6);
      expect(Math.max(...ys)).toBeCloseTo(N(hi), 6);
      return;
    }
    const [, rule] = body.match(/^f\(x\) = (.*)\.  Értékkészlet: ___$/)!;
    const ys: number[] = [];
    for (let x = -60; x <= 60; x += 0.25) ys.push(evaluate(rule, { x }));
    const [, o, v] = ans.match(/^f\(x\) (≥|≤) (.+)$/)!;
    expect(o === '≥' ? Math.min(...ys) : Math.max(...ys)).toBeCloseTo(N(v), 9);
  },
  'w9-haromszog-szog': polygonAngles, 'w9-egyenlo-szaru': (t) => {
    polygonAngles(t);
    const p = (t.figure as PolygonFigure).pts;
    close(Math.hypot(p[2][0] - p[0][0], p[2][1] - p[0][1]), Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]), 'AC = BC');
  },
  'w9-haromszog-egyenlotlenseg': (t) => {
    const [, a, b, c] = text(t.body).match(/^a = (\d+) cm, b = (\d+) cm, c = (\d+) cm   ___$/)!.map(Number);
    expect(text(t.answer)).toBe(a + b > c && a + c > b && b + c > a ? 'igen' : 'nem');
  },
  'w9-thalesz': (t) => {
    polygonAngles(t);
    const f = t.figure as PolygonFigure;
    expect(interior(f.pts, 2)).toBeCloseTo(90, 6);
    close(Math.hypot(f.pts[2][0], f.pts[2][1]), 1, 'C a körön');
  },
  'w9-negyszog-szog': polygonAngles, 'w9-negyszog-nevezetes': polygonAngles,
  'w9-transzformacio': (t) => {
    const [, x, y, opText] = text(t.body).match(/^P\((.+); (.+)\), (.+): ___$/)!;
    const [X, Y] = [N(x), N(y)];
    const [, nx, ny] = text(t.answer).match(/^P'\((.+); (.+)\)$/)!;
    const v = opText.match(/v\((.+); (.+)\)/);
    const exp = opText.includes('x tengely') ? [X, -Y] : opText.includes('y tengely') ? [-X, Y] : opText.includes('tükrözés az origó') ? [-X, -Y]
      : v ? [X + N(v[1]), Y + N(v[2])] : [-Y, X];
    expect([N(nx), N(ny)]).toEqual(exp);
  },
};

function polygonRight(t: Task) {
  const f = t.figure as PolygonFigure;
  for (const a of f.angles ?? []) if (a.right) expect(interior(f.pts, a.i)).toBeCloseTo(90, 9);
}

// ─── Tesztek ──────────────────────────────────────────────────────────────
const ALL: TaskType[] = [...GRADE8, ...GRADE9];

describe('időkitöltő – 8. és 9. osztály', () => {
  it('mennyiség, témakörök, azonosítók', () => {
    expect(GRADE8.length).toBeGreaterThanOrEqual(30);
    expect(GRADE8.length).toBeLessThanOrEqual(38);
    expect(GRADE9.length).toBeGreaterThanOrEqual(20);
    expect(GRADE9.length).toBeLessThanOrEqual(28);
    for (const [g, list] of [[8, GRADE8], [9, GRADE9]] as const) {
      const groups = new Set(list.map((t) => t.group));
      expect(groups.size).toBeGreaterThanOrEqual(5);
      expect(groups.size).toBeLessThanOrEqual(9);
      for (const t of list) {
        expect(t.grade).toBe(g);
        expect(t.id).toMatch(new RegExp(`^w${g}-[a-z0-9-]+$`));
        expect(t.title.length, t.title).toBeLessThanOrEqual(40);
        expect((t.instruction ?? '').length, t.instruction).toBeLessThanOrEqual(40);
      }
    }
    expect(new Set(ALL.map((t) => t.id)).size).toBe(ALL.length);
  });

  it('minden típusnak van ellenőrzője', () => {
    expect(ALL.filter((t) => !CHECKS[t.id]).map((t) => t.id)).toEqual([]);
  });

  it.each(ALL.map((t) => [t.id, t] as const))('%s: helyes megoldás, rövid sor, hű ábra', (_id, type) => {
    const rng = makeRng(2026);
    for (let i = 0; i < 250; i++) {
      const task = type.gen(rng);
      const body = text(task.body);
      expect(body.length, body).toBeLessThanOrEqual(60);
      expect(body).not.toMatch(/\n/);
      if (task.figure) inWindow(task.figure);
      CHECKS[type.id](task);
    }
  });

  it.each(ALL.map((t) => [t.id, t] as const))('%s: legalább 25 különböző feladat', (_id, type) => {
    expect(taskStream(type, 5).take(25)).toHaveLength(25);
  });
});
