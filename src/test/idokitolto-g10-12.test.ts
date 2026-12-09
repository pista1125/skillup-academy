import { describe, expect, it } from 'vitest';
import { inlineToText } from '@/lib/vectorPdf/inline';
import type { Inline } from '@/lib/vectorPdf/types';
import { GRADE10 } from '@/components/math/tools/idokitolto/engine/grade10';
import { GRADE11 } from '@/components/math/tools/idokitolto/engine/grade11';
import { GRADE12 } from '@/components/math/tools/idokitolto/engine/grade12';
import type { Figure, Task, TaskType } from '@/components/math/tools/idokitolto/engine/types';
import { makeRng } from '@/components/math/tools/idokitolto/engine/util';

const ALL = [...GRADE10, ...GRADE11, ...GRADE12];
const N = 200;
const type = (id: string): TaskType => {
  const t = ALL.find((x) => x.id === id);
  if (!t) throw new Error(`nincs ilyen típus: ${id}`);
  return t;
};
const tasks = (id: string, seed = 7): Task[] => {
  const rng = makeRng(seed);
  return Array.from({ length: N }, () => type(id).gen(rng));
};
const text = (x: Inline) => inlineToText(x);
const body = (t: Task) => text(t.body);
const answer = (t: Task) => text(t.answer);

describe('időkitöltő 10–12. osztály – általános', () => {
  it('mennyiség, azonosítók, témakörök', () => {
    for (const [list, g] of [[GRADE10, 10], [GRADE11, 11], [GRADE12, 12]] as const) {
      expect(list.length).toBeGreaterThanOrEqual(20);
      expect(list.length).toBeLessThanOrEqual(28);
      const groups = new Set(list.map((t) => t.group));
      expect(groups.size).toBeGreaterThanOrEqual(5);
      expect(groups.size).toBeLessThanOrEqual(9);
      for (const t of list) {
        expect(t.grade).toBe(g);
        expect(t.id).toMatch(new RegExp(`^w${g}-[a-z0-9-]+$`));
        expect(t.title.length).toBeLessThanOrEqual(40);
        expect((t.instruction ?? '').length).toBeLessThanOrEqual(40);
      }
    }
    expect(new Set(ALL.map((t) => t.id)).size).toBe(ALL.length);
  });

  it.each(ALL.map((t) => [t.id] as const))('%s: rövid sor, elég sokféle feladat', (id) => {
    const list = tasks(id, 99);
    for (const t of list) {
      const b = body(t);
      expect(b.length, b).toBeLessThanOrEqual(60);
      for (const s of [b, answer(t)]) {
        expect(s).not.toMatch(/NaN|undefined|Infinity|null|-\d|\d\.\d/);
      }
    }
    const distinct = new Set(list.map((t) => t.key)).size;
    expect(distinct, id).toBeGreaterThanOrEqual(20);
  });
});

// ─── Kiértékelő segédek ────────────────────────────────────────────────────

/** Magyar szám → JS szám. */
const P = (s: string) => Number(s.trim().replace(/−/g, '-').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(',', '.'));
const close = (a: number, b: number, msg?: string) =>
  expect(Math.abs(a - b) / Math.max(1, Math.abs(a), Math.abs(b)), msg ?? `${a} ≠ ${b}`).toBeLessThan(1e-9);
const nums = (s: string) => [...s.matchAll(/−?\d{1,3}(?: \d{3})+(?!\d)|−?\d+(?:,\d+)?/g)].map((m) => P(m[0]));
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const binom = (n: number, k: number) => fact(n) / (fact(k) * fact(n - k));
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const isPrime = (n: number) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((d) => n % d);

/** Szövegrész JS-kifejezéssé alakítása. */
function strJs(s: string): string {
  return s
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1')
    .replace(/−/g, '-').replace(/·/g, '*').replace(/ : /g, ' / ')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/\blg\b/g, 'LOG[10]')
    .replace(/\|([^|]+)\|/g, 'Math.abs($1)')
    .replace(/π/g, 'PI')
    .replace(/(\d)([a-zA-Z(])/g, '$1*$2')
    .replace(/\)\s*\(/g, ')*(')
    .replace(/\b([xyn])\(/g, '$1*(')
    .replace(/²/g, '**2').replace(/³/g, '**3')
    .replace(/\^/g, '**')
    .replace(/(^|[^\w)\s])\s*-(\w+|\([^()]*\))\*\*(\w+)/g, '$1-($2**$3)')
    .replace(/^-(\w+|\([^()]*\))\*\*(\w+)/g, '-($1**$2)');
}

/** Matematikai sor → JS-kifejezés (tört, hatvány, gyök, n-edik gyök, log). */
function nodeJs(nodes: Inline): string {
  const parts: string[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    let js: string;
    if (typeof n === 'string') js = strJs(n);
    else if (n.t === 'frac') js = `((${nodeJs(n.n)})/(${nodeJs(n.d)}))`;
    else if (n.t === 'sqrt') js = `Math.sqrt(${nodeJs(n.of)})`;
    else if (n.t === 'sup' && text(n.base) === '' && typeof nodes[i + 1] === 'object' && (nodes[i + 1] as { t: string }).t === 'sqrt') {
      const of = (nodes[i + 1] as { of: Inline }).of;
      js = `NROOT(${nodeJs(of)}, ${nodeJs(n.exp)})`;
      i++;
    } else if (n.t === 'sup') js = `((${nodeJs(n.base)})**(${nodeJs(n.exp)}))`;
    else if (n.t === 'sub' && text(n.base) === 'log') js = `LOG[${text(n.sub)}]`;
    else throw new Error(`nem értékelhető elem: ${JSON.stringify(n)}`);
    const prev = parts[parts.length - 1] ?? '';
    if (/[\w)]$/.test(prev) && /^[\w(]/.test(js)) parts.push('*');
    parts.push(js);
  }
  // LOG[b] arg → LOGF(b, arg)
  let s = parts.join('');
  for (let k = s.indexOf('LOG['); k >= 0; k = s.indexOf('LOG[')) {
    const close = s.indexOf(']', k);
    const base = s.slice(k + 4, close);
    let j = close + 1;
    while (s[j] === ' ' || s[j] === '*') j++;
    let end = j;
    if (s.startsWith('Math.sqrt(', j)) end = j + 'Math.sqrt'.length;
    if (s[end] === '(') {
      let depth = 0;
      for (; end < s.length; end++) {
        if (s[end] === '(') depth++;
        if (s[end] === ')' && --depth === 0) break;
      }
      end++;
    } else while (/[\w.]/.test(s[end] ?? '')) end++;
    s = `${s.slice(0, k)}LOGF(${base}, ${s.slice(j, end)})${s.slice(end)}`;
  }
  return s;
}

function evalJs(js: string, vars: Record<string, number> = {}): number {
  const names = ['x', 'y', 'n', 'a', 'b', ...Object.keys(vars).filter((k) => !['x', 'y', 'n', 'a', 'b'].includes(k))];
  const vals = names.map((k) => vars[k] ?? 1.37);
  const fn = new Function(
    'PI', 'NROOT', 'LOGF', ...names,
    `"use strict"; return (${js});`,
  );
  const nroot = (v: number, k: number) => (v < 0 ? -((-v) ** (1 / k)) : v ** (1 / k));
  return fn(Math.PI, nroot, (b: number, v: number) => Math.log(v) / Math.log(b), ...vals) as number;
}
const val = (nodes: Inline, vars?: Record<string, number>) => evalJs(nodeJs(nodes), vars);

/** A body-ból az első „ = ” előtti rész. */
function leftOf(nodes: Inline): Inline {
  const i = nodes.findIndex((n) => typeof n === 'string' && n.includes(' = '));
  const s = nodes[i] as string;
  const pre = s.slice(0, s.indexOf(' = '));
  return [...nodes.slice(0, i), ...(pre ? [pre] : [])];
}

/** A sor az utolsó „ = ” után (ha van benne egyenlőségjel). */
function afterEq(src: Inline): Inline {
  for (let i = src.length - 1; i >= 0; i--) {
    const n = src[i];
    if (typeof n === 'string' && n.includes(' = ')) return [n.slice(n.lastIndexOf(' = ') + 3), ...src.slice(i + 1)];
  }
  return [...src];
}

/** A válasz értéke: „x = ”, mértékegység és fok nélkül. */
function ansVal(t: Task, vars?: Record<string, number>): number {
  const nodes = afterEq(t.answer);
  const last = nodes.length - 1;
  if (typeof nodes[last] === 'string') nodes[last] = (nodes[last] as string).replace(/ ?(cm²|cm³|cm|Ft|%|°)$/, '');
  return val(nodes.filter((n) => n !== ''), vars);
}

/** Az egyenletrész a body elejéről, az első „;” előtt. */
function equationPart(nodes: Inline): Inline {
  const out: Inline = [];
  for (const n of nodes) {
    if (typeof n === 'string' && n.includes(';')) {
      out.push(n.slice(0, n.indexOf(';')));
      return out;
    }
    out.push(n);
  }
  return out;
}

/** „bal = jobb” egyenlet / egyenlőtlenség igazsága adott változókkal. */
function holds(nodes: Inline, vars: Record<string, number>): boolean {
  const js = nodeJs(nodes).replace(/≤/g, '<=').replace(/≥/g, '>=');
  const m = js.match(/^(.*?)\s(=|<=|>=|<|>)\s(.*)$/)!;
  const [l, r] = [evalJs(m[1], vars), evalJs(m[3], vars)];
  const eps = 1e-9;
  switch (m[2]) {
    case '=': return Math.abs(l - r) < 1e-7;
    case '<': return l < r - eps;
    case '>': return l > r + eps;
    case '<=': return l <= r + eps;
    default: return l >= r - eps;
  }
}

const rootsOf = (t: Task) => [...answer(t).matchAll(/= (−?\d+)/g)].map((m) => P(m[1]));

const parseTerms = (s: string) => Object.fromEntries([...s.matchAll(/(\w+(?:_\w+)?) = (−?[\d ]*\d(?:,\d+)?)/g)].map((m) => [m[1], P(m[2])]));

describe('időkitöltő 10. osztály – a megoldás helyes', () => {
  it.each(['w10-gyok-szorzat', 'w10-gyok-kiemeles', 'w10-gyok-osszevonas', 'w10-hatvany-negativ', 'w10-tortkitevo', 'w10-normalalak'])(
    '%s: a bal oldal értéke = válasz', (id) => {
      for (const t of tasks(id)) close(val(leftOf(t.body)), ansVal(t), `${body(t)} → ${answer(t)}`);
    },
  );

  it.each(['w10-nevezetes', 'w10-szorzatta'])('%s: a kitöltött azonosság minden x-re igaz', (id) => {
    for (const t of tasks(id)) {
      const filled = body(t).replace('___', answer(t));
      const [l, r] = filled.split(' = ');
      for (const x of [-2.3, 0.7, 3.1]) close(evalJs(strJs(l), { x }), evalJs(strJs(r), { x }), filled);
    }
  });

  it.each(['w10-gyoktenyezo', 'w10-megoldokeplet'])('%s: a gyökök kielégítik az egyenletet', (id) => {
    for (const t of tasks(id)) {
      const roots = rootsOf(t);
      expect(new Set(roots).size, answer(t)).toBe(2);
      for (const x of roots) expect(holds(equationPart(t.body), { x }), `${body(t)} x = ${x}`).toBe(true);
    }
  });

  const coeffs = (t: Task) => {
    const expr = body(t).split(' = 0')[0];
    const f = (x: number) => evalJs(strJs(expr), { x });
    const c = f(0);
    return { a: (f(1) + f(-1)) / 2 - c, b: (f(1) - f(-1)) / 2, c };
  };
  it('w10-diszkriminans', () => {
    for (const t of tasks('w10-diszkriminans')) {
      const { a, b, c } = coeffs(t);
      const D = b * b - 4 * a * c;
      if (body(t).includes('D = ___')) expect(answer(t)).toBe(`D = ${D < 0 ? '−' : ''}${Math.abs(D)}`);
      else expect(answer(t).startsWith(String(D > 0 ? 2 : D === 0 ? 1 : 0))).toBe(true);
    }
  });
  it('w10-viete', () => {
    for (const t of tasks('w10-viete')) {
      const { a, b, c } = coeffs(t);
      const [s, p] = nums(answer(t).replace(/x_\d/g, ''));
      close(s, -b / a);
      close(p, c / a);
    }
  });
  it('w10-egyenletrendszer', () => {
    for (const t of tasks('w10-egyenletrendszer')) {
      const { x, y } = parseTerms(answer(t));
      for (const e of body(t).split(';')) expect(holds([e.trim()], { x, y }), body(t)).toBe(true);
    }
  });
  it.each(['w10-egyenlotlenseg', 'w10-masodfoku-egyenlotlenseg'])('%s: a megoldáshalmaz egyezik', (id) => {
    for (const t of tasks(id)) {
      const ineq = equationPart(t.body);
      const ans = answer(t).replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/−/g, '-');
      const between = ans.match(/^(-?\d+) (<=?) x (<=?) (-?\d+)$/);
      const js = between ? `${between[1]} ${between[2]} x && x ${between[3]} ${between[4]}` : ans.replace(' vagy ', ' || ');
      for (let x = -12; x <= 12; x += 0.5) {
        expect(holds(ineq, { x }), `${body(t)} | ${answer(t)} | x = ${x}`).toBe(evalJs(js, { x }) as unknown as boolean);
      }
    }
  });
  it('w10-gyokos', () => {
    for (const t of tasks('w10-gyokos')) expect(holds(equationPart(t.body), { x: ansVal(t) }), body(t)).toBe(true);
  });
  it('w10-parabola', () => {
    for (const t of tasks('w10-parabola')) {
      const f = (x: number) => evalJs(strJs(body(t).split(';')[0].replace('f(x) = ', '')), { x });
      if (body(t).includes('csúcspont')) {
        const [u, v] = nums(answer(t));
        close(f(u), v);
        close(f(u + 1), v + 1);
        close(f(u - 1), v + 1);
      } else if (body(t).includes('zérushely')) {
        const [r1, r2] = nums(answer(t));
        expect(r1).not.toBe(r2);
        close(f(r1), 0);
        close(f(r2), 0);
      } else {
        const tt = P(body(t).match(/f\((−?\d+)\) = ___/)![1]);
        close(f(tt), ansVal(t));
      }
    }
  });
  it('w10-grafikon: a szabály illeszkedik a rajzra, és a rajz az ablakon belül van', () => {
    for (const t of tasks('w10-grafikon')) {
      const fig = t.figure as Extract<Figure, { kind: 'coords' }>;
      const f = (x: number) => evalJs(strJs(answer(t).replace('f(x) = ', '')), { x });
      expect(fig.segments!.length).toBeGreaterThan(5);
      for (const s of fig.segments!) {
        for (const [x, y] of [s.a, s.b]) {
          close(f(x), y);
          expect(x >= fig.x[0] && x <= fig.x[1] && y >= fig.y[0] - 1e-9 && y <= fig.y[1] + 1e-9).toBe(true);
        }
      }
      const v = fig.points![0];
      close(f(v.x), v.y);
    }
  });
  it('w10-hasonlo-oldal', () => {
    for (const t of tasks('w10-hasonlo-oldal')) {
      const [a, b] = body(t).replace('___', answer(t)).split('  és  ').map((s) => s.split('; ').map(P));
      for (let i = 1; i < 3; i++) close(b[i] / a[i], b[0] / a[0], body(t));
    }
  });
  it('w10-hasonlo-arany', () => {
    for (const t of tasks('w10-hasonlo-arany')) {
      const b = body(t);
      if (b.startsWith('T_1')) { const [, , l] = nums(b); expect(nums(answer(t))[0]).toBe(nums(b)[1] * l * l); }
      else if (b.startsWith('K_1')) { const [, , l] = nums(b); expect(nums(answer(t))[0]).toBe(nums(b)[1] * l); }
      else {
        const [p, q] = nums(b);
        const [r, s] = nums(answer(t));
        if (b.startsWith('Oldalak')) close(r / s, (p / q) ** 2);
        else close(r / s, Math.sqrt(p / q));
      }
    }
  });
  it('w10-magassagtetel: derékszögű a rajz, és a válasz a rajzhoz illik', () => {
    for (const t of tasks('w10-magassagtetel')) {
      const fig = t.figure as Extract<Figure, { kind: 'polygon' }>;
      const [A, T, B, C] = fig.pts;
      close((A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1]), 0);
      close(T[0], C[0]);
      const want = body(t).startsWith('m') ? C[1] : B[0] - T[0];
      close(ansVal(t), want, answer(t));
    }
  });
  it('w10-keruleti-szog', () => {
    for (const t of tasks('w10-keruleti-szog')) {
      const b = body(t);
      const [x] = nums(b);
      const y = ansVal(t);
      if (b.startsWith('Középponti')) close(y, x / 2);
      else if (b.startsWith('Kerületi')) close(y, 2 * x);
      else if (b.startsWith('Húr')) close(x + y, 180);
      else close(x + y, 90);
    }
  });
  it('w10-koriv', () => {
    for (const t of tasks('w10-koriv')) {
      const b = body(t);
      const v = ansVal(t);
      if (t.figure) {
        const r = nums(text((t.figure as Extract<Figure, { kind: 'circle' }>).label))[0];
        close(v, b.startsWith('T') ? r * r * Math.PI : 2 * r * Math.PI);
      } else {
        const [r, a] = nums(b);
        close(v, b.includes('ív') ? (r * Math.PI * a) / 180 : (r * r * Math.PI * a) / 360);
      }
    }
  });
  it('w10-logika', () => {
    for (const t of tasks('w10-logika')) {
      const b = body(t).replace(': ___', '');
      let v: boolean;
      const m = b.match(/^A (igaz|hamis), B (igaz|hamis)\.\s+(.*)$/);
      if (m) {
        const A = m[1] === 'igaz';
        const B = m[2] === 'igaz';
        v = ({ 'A és B': A && B, 'A vagy B': A || B, 'nem A': !A, 'nem B': !B, 'ha A, akkor B': !A || B, 'A és nem B': A && !B, 'nem A vagy B': !A || B } as Record<string, boolean>)[m[3]];
      } else {
        const op = b.includes(' és ') ? ' és ' : ' vagy ';
        const [p1, p2] = b.split(op).map((s) => {
          const [n] = nums(s);
          if (s.endsWith('páros')) return n % 2 === 0;
          if (s.endsWith('prím')) return isPrime(n);
          if (s.includes('3-mal')) return n % 3 === 0;
          return n > nums(s)[1];
        });
        v = op === ' és ' ? p1 && p2 : p1 || p2;
      }
      expect(answer(t), b).toBe(v ? 'igaz' : 'hamis');
    }
  });
  it.each(['w10-statisztika', 'w11-statisztika'])('%s', (id) => {
    for (const t of tasks(id)) {
      const b = body(t);
      if (b.includes('mértani')) {
        const [x, y] = nums(b);
        close(ansVal(t), Math.sqrt(x * y));
        continue;
      }
      const data = nums(b.slice(0, b.lastIndexOf('.')));
      const s = [...data].sort((x, y) => x - y);
      const n = data.length;
      const mean = data.reduce((x, y) => x + y, 0) / n;
      const want = b.includes('Átlag') ? mean
        : b.includes('Medián') ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2)
          : b.includes('Terjedelem') ? s[n - 1] - s[0]
            : b.includes('Szórás') ? Math.sqrt(data.reduce((acc, x) => acc + (x - mean) ** 2, 0) / n)
              : NaN;
      if (b.includes('Módusz')) {
        const counts = data.map((x) => data.filter((y) => y === x).length);
        const max = Math.max(...counts);
        expect(new Set(data.filter((_, i) => counts[i] === max)).size).toBe(1);
        close(ansVal(t), data[counts.indexOf(max)]);
      } else close(ansVal(t), want, b);
    }
  });
  it('w10-valoszinuseg', () => {
    const dice = (pred: (k: number) => boolean) => [1, 2, 3, 4, 5, 6].filter(pred).length / 6;
    for (const t of tasks('w10-valoszinuseg')) {
      const b = body(t);
      const ev = b.match(/P\((.*)\)/)![1];
      let want: number;
      if (b.startsWith('Kocka')) {
        const k = nums(ev)[0];
        want = ev === 'páros' ? 0.5 : ev === 'páratlan' ? 0.5 : ev === 'prím' ? dice(isPrime) : ev === '3-mal osztható' ? dice((x) => x % 3 === 0)
          : ev.startsWith('legalább') ? dice((x) => x >= k) : dice((x) => x < k);
      } else if (b.startsWith('Két érme')) {
        const outcomes = ['FF', 'FI', 'IF', 'II'];
        const pred = { 'két fej': (o: string) => o === 'FF', 'két írás': (o: string) => o === 'II', 'egy fej, egy írás': (o: string) => o[0] !== o[1], 'legalább egy fej': (o: string) => o.includes('F') }[ev]!;
        want = outcomes.filter(pred).length / 4;
      } else {
        const [r, k] = nums(b);
        want = r / (r + k);
      }
      close(ansVal(t), want, b);
    }
  });
});

describe('időkitöltő 11. osztály – a megoldás helyes', () => {
  it('w11-hatvany-azonossag és w11-nedik-gyok: a bal oldal = a válasz (változóval is)', () => {
    for (const id of ['w11-hatvany-azonossag', 'w11-nedik-gyok']) {
      for (const t of tasks(id)) {
        const vars = { a: 1.3, b: 1.7, x: 2.1 };
        close(val(leftOf(t.body), vars), ansVal(t, vars), `${body(t)} → ${answer(t)}`);
      }
    }
  });
  it.each(['w11-log-ertek', 'w11-log-azonossag', 'w11-faktorialis'])('%s: a bal oldal értéke = válasz', (id) => {
    const withFact = (nodes: Inline): Inline => nodes.map((n) => (typeof n === 'string' ? n.replace(/(\d+)!/g, (_, k) => String(fact(Number(k)))) : n.t === 'frac' ? { ...n, n: withFact(n.n), d: withFact(n.d) } : n));
    for (const t of tasks(id)) close(val(withFact(leftOf(t.body))), ansVal(t), `${body(t)} → ${answer(t)}`);
  });
  it.each(['w11-log-definicio', 'w11-exp-log-egyenlet'])('%s: a megoldás kielégíti az egyenletet', (id) => {
    for (const t of tasks(id)) expect(holds(equationPart(t.body), { x: ansVal(t) }), `${body(t)} → ${answer(t)}`).toBe(true);
  });
  it('w11-fok-radian', () => {
    for (const t of tasks('w11-fok-radian')) {
      const b = body(t);
      if (b.includes('rad')) close(ansVal(t), (nums(b)[0] * Math.PI) / 180);
      else close(val(leftOf(t.body)), (ansVal(t) * Math.PI) / 180);
    }
  });
  it('w11-nevezetes-szogek', () => {
    for (const t of tasks('w11-nevezetes-szogek')) {
      const left = leftOf(t.body);
      const f = (left[0] as string).slice(0, (left[0] as string).indexOf(' '));
      const argNodes: Inline = [(left[0] as string).slice(f.length + 1), ...left.slice(1)].filter((n) => n !== '');
      const argText = text(argNodes);
      const rad = argText.includes('°') ? (P(argText.replace('°', '')) * Math.PI) / 180 : val(argNodes);
      const v = f === 'sin' ? Math.sin(rad) : f === 'cos' ? Math.cos(rad) : Math.tan(rad);
      close(ansVal(t), v, body(t));
    }
  });
  it('w11-derekszogu: hű rajz, helyes oldal', () => {
    for (const t of tasks('w11-derekszogu')) {
      const fig = t.figure as Extract<Figure, { kind: 'polygon' }>;
      const [A, C, B] = fig.pts;
      close((A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1]), 0);
      const alpha = nums(text(fig.angles![0].text!))[0];
      close((Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI, alpha);
      const len = [Math.hypot(C[0] - A[0], C[1] - A[1]), Math.hypot(B[0] - C[0], B[1] - C[1]), Math.hypot(A[0] - B[0], A[1] - B[1])];
      const given = fig.sides!.find((s) => text(s.text) !== 'x')!;
      const asked = fig.sides!.find((s) => text(s.text) === 'x')!;
      const scale = nums(text(given.text))[0] / len[given.i];
      close(ansVal(t), len[asked.i] * scale, `${answer(t)}`);
    }
  });
  it('w11-trig-egyenlet: minden megoldás megvan', () => {
    for (const t of tasks('w11-trig-egyenlet')) {
      const b = body(t);
      const f = b.slice(0, b.indexOf(' '));
      // body: ['sin x = ', ...pontos érték, ',   0° ≤ x ≤ R°']
      const v = val(t.body.slice(1, -1));
      const R = nums(b.slice(b.lastIndexOf('≤')))[0];
      const sols: number[] = [];
      for (let d = 0; d <= R; d++) {
        const r = (d * Math.PI) / 180;
        if (f === 'tg' && d % 180 === 90) continue;
        const y = f === 'sin' ? Math.sin(r) : f === 'cos' ? Math.cos(r) : Math.tan(r);
        if (Math.abs(y - v) < 1e-9) sols.push(d);
      }
      expect(nums(answer(t)), b).toEqual(sols);
    }
  });
  it('w11-terulet-szinusz: a rajz és a terület egyezik', () => {
    for (const t of tasks('w11-terulet-szinusz')) {
      const fig = t.figure as Extract<Figure, { kind: 'polygon' }>;
      const [[x1, y1], [x2, y2], [x3, y3]] = fig.pts;
      const T = Math.abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)) / 2;
      close(ansVal(t), T, answer(t));
      const a = nums(text(fig.sides![0].text))[0];
      const b = nums(text(fig.sides![1].text))[0];
      close(Math.hypot(x2 - x1, y2 - y1), a);
      close(Math.hypot(x3 - x1, y3 - y1), b);
    }
  });
  it('w11-tavolsag, w11-felezopont', () => {
    for (const t of tasks('w11-tavolsag')) {
      const [ax, ay, bx, by] = nums(body(t));
      close(ansVal(t), Math.hypot(bx - ax, by - ay));
      const fig = t.figure as Extract<Figure, { kind: 'coords' }>;
      for (const p of fig.points!) expect(p.x >= fig.x[0] && p.x <= fig.x[1] && p.y >= fig.y[0] && p.y <= fig.y[1]).toBe(true);
    }
    for (const t of tasks('w11-felezopont')) {
      const [ax, ay, bx, by] = nums(body(t));
      expect(nums(answer(t))).toEqual([(ax + bx) / 2, (ay + by) / 2]);
    }
  });
  it('w11-meredekseg', () => {
    for (const t of tasks('w11-meredekseg')) {
      const b = body(t).startsWith('P(') ? body(t) : body(t).split(';')[0];
      let m: number;
      if (b.startsWith('P(')) {
        const [px, py, qx, qy] = nums(b);
        m = (qy - py) / (qx - px);
      } else if (b.startsWith('y = ')) {
        const f = (x: number) => evalJs(strJs(b.slice(4)), { x });
        m = f(1) - f(0);
      } else {
        const g = (x: number, y: number) => evalJs(strJs(b.split(' = ')[0]), { x, y });
        m = -(g(1, 0) - g(0, 0)) / (g(0, 1) - g(0, 0));
      }
      close(ansVal(t), m, body(t));
    }
  });
  it('w11-egyenes', () => {
    for (const t of tasks('w11-egyenes')) {
      const ans = [...t.answer];
      ans[0] = (ans[0] as string).replace('y = ', '');
      const f = (x: number) => val(ans.filter((n) => n !== ''), { x });
      if (t.figure) {
        const fig = t.figure as Extract<Figure, { kind: 'coords' }>;
        const l = fig.lines![0];
        for (const x of [-1, 0, 2]) close(f(x), l.m * x + l.b);
        for (const p of fig.points!) {
          close(f(p.x), p.y);
          expect(p.x >= fig.x[0] && p.x <= fig.x[1] && p.y >= fig.y[0] && p.y <= fig.y[1]).toBe(true);
        }
      } else {
        const [m, x0, y0] = nums(body(t));
        close(f(x0), y0);
        close(f(1) - f(0), m);
      }
    }
  });
  it('w11-kor-egyenlet', () => {
    for (const t of tasks('w11-kor-egyenlet')) {
      const isEq = body(t).startsWith('(') || body(t).startsWith('x');
      const eqText = isEq ? body(t).split(';')[0] : answer(t);
      const [u, v, r] = isEq ? nums(answer(t)) : nums(body(t));
      const [l, rhs] = eqText.split(' = ');
      const g = (x: number, y: number) => evalJs(strJs(l), { x, y });
      close(g(u, v), 0);
      close(g(u + r, v), P(rhs));
      close(P(rhs), r * r);
    }
  });
  it('w11-vektor', () => {
    for (const t of tasks('w11-vektor')) {
      const b = body(t);
      const [a1, a2] = nums(b.slice(0, b.indexOf(')')));
      const rest = b.slice(b.indexOf(')') + 1);
      const [b1, b2] = rest.includes('b(') ? nums(rest.slice(0, rest.indexOf(')'))) : [0, 0];
      const label = b.split(';   ')[1].split(' = (')[0];
      const want = label === 'a + b' ? [a1 + b1, a2 + b2] : label === 'a − b' ? [a1 - b1, a2 - b2] : label === '2a + b' ? [2 * a1 + b1, 2 * a2 + b2] : [P(label.slice(0, -1)) * a1, P(label.slice(0, -1)) * a2];
      expect(nums(answer(t).slice(answer(t).indexOf('('))), b).toEqual(want.map((v) => v + 0));
    }
  });
  it('w11-kivalasztas, w11-sorrend, w11-graf', () => {
    for (const t of tasks('w11-kivalasztas')) {
      const b = body(t);
      const [x, y] = nums(b);
      const want = b.startsWith('Hány átló') ? (x * (x - 3)) / 2 : b.includes('fős csapat') ? binom(y, x) : binom(x, 2);
      expect(ansVal(t), b).toBe(want);
    }
    for (const t of tasks('w11-sorrend')) {
      const b = body(t);
      let want: number;
      if (b.includes('sorba')) want = fact(nums(b)[0]);
      else if (b.includes('dobogó')) { const n = nums(b)[0]; want = n * (n - 1) * (n - 2); }
      else if (b.includes('jegye')) { const [k, ...d] = nums(b); want = d.length ** k; }
      else {
        const w = b.match(/az? (\S+) betűinek/)![1];
        const seen = new Set<string>();
        const perms = (s: string, pre = ''): void => { if (!s) seen.add(pre); for (let i = 0; i < s.length; i++) perms(s.slice(0, i) + s.slice(i + 1), pre + s[i]); };
        perms(w);
        want = seen.size;
      }
      expect(ansVal(t), b).toBe(want);
    }
    for (const t of tasks('w11-graf')) {
      const b = body(t);
      const ns = nums(b);
      const want = b.includes('teljes') ? binom(ns[0], 2) : b.startsWith('Fokszám') ? ns.reduce((x, y) => x + y, 0) / 2 : b.includes(' fa ') ? ns[0] - 1 : (ns[0] * ns[1]) / 2;
      if (b.startsWith('Fokszám')) expect(ns.reduce((x, y) => x + y, 0) % 2).toBe(0);
      expect(ansVal(t), b).toBe(want);
    }
  });
  it('w11-szamrendszer, w11-lnko-lkkt', () => {
    const fromBase = (s: string) => { const [d, b] = s.split('_'); return parseInt(d, Number(b)); };
    for (const t of tasks('w11-szamrendszer')) {
      const b = body(t);
      if (b.includes('kettes')) expect(fromBase(answer(t))).toBe(nums(b)[0]);
      else expect(P(answer(t))).toBe(fromBase(b.split(' = ')[0]));
    }
    for (const t of tasks('w11-lnko-lkkt')) {
      const [x, y] = nums(body(t));
      expect(P(answer(t))).toBe(body(t).startsWith('lnko') ? gcd(x, y) : (x * y) / gcd(x, y));
    }
  });
  it('w11-valoszinuseg', () => {
    const sums = (pred: (s: number) => boolean) => {
      let c = 0;
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (pred(i + j)) c++;
      return c / 36;
    };
    for (const t of tasks('w11-valoszinuseg')) {
      const b = body(t);
      let want: number;
      if (b.startsWith('Két kockával')) {
        const s = nums(b)[0];
        want = sums((x) => (b.includes('≥') ? x >= s : b.includes('≤') ? x <= s : x === s));
      } else if (b.startsWith('3 érme')) {
        want = b.includes('legalább') ? 7 / 8 : binom(3, nums(b.slice(8))[0]) / 8;
      } else {
        const [r, k] = nums(b);
        const all = binom(r + k, 2);
        want = b.includes('P(2 piros)') ? binom(r, 2) / all : b.includes('P(2 kék)') ? binom(k, 2) / all : (r * k) / all;
      }
      close(ansVal(t), want, b);
    }
  });
});

describe('időkitöltő 12. osztály – a megoldás helyes', () => {
  /** A „név = érték” párok a body-ból (a_1, d, q, S_n …), a q = 1/2 törttel is. */
  const terms = (t: Task) => parseTerms(body(t).replace('q = 1/2', 'q = 0,5'));
  const asked = (t: Task) => body(t).match(/(\w+) = ___/)![1];

  it('számtani sorozat', () => {
    for (const id of ['w12-szamtani-n', 'w12-szamtani-d', 'w12-szamtani-osszeg']) {
      for (const t of tasks(id)) {
        const b = body(t);
        if (b.includes('...')) {
          const ns = nums(b);
          const last = ns[ns.length - 1];
          const want = b.startsWith('1 + 2') ? (last * (last + 1)) / 2 : ((last + 1) / 2) ** 2;
          expect(ansVal(t), b).toBe(want);
          continue;
        }
        const k = terms(t);
        const idx = Object.keys(k).filter((x) => x.startsWith('a_')).map((x) => Number(x.slice(2)));
        // a_1 és d meghatározása a megadott adatokból
        let a1: number;
        let d: number;
        if ('d' in k) [a1, d] = [k.a_1, k.d];
        else {
          const [i, j] = idx;
          d = (k[`a_${j}`] - k[`a_${i}`]) / (j - i);
          a1 = k[`a_${i}`] - (i - 1) * d;
        }
        const name = asked(t);
        const want = name === 'd' ? d : name.startsWith('a_') ? a1 + (Number(name.slice(2)) - 1) * d
          : (Number(name.slice(2)) * (2 * a1 + (Number(name.slice(2)) - 1) * d)) / 2;
        // ha d-t vagy tagot kérdezünk, d egész legyen (az S_n-es alaknál nem kell)
        expect(Number.isInteger(d) || name.startsWith('S_'), b).toBe(true);
        close(ansVal(t), want, b);
      }
    }
  });
  it('mértani sorozat', () => {
    for (const id of ['w12-mertani-n', 'w12-mertani-q', 'w12-mertani-osszeg']) {
      for (const t of tasks(id)) {
        const b = body(t);
        if (b.includes('...')) {
          const ns = nums(b);
          const q = ns[1];
          const last = ns[ns.length - 1];
          close(ansVal(t), (last * q - 1) / (q - 1), b);
          continue;
        }
        const k = terms(t);
        const idx = Object.keys(k).filter((x) => x.startsWith('a_')).map((x) => Number(x.slice(2)));
        let a1: number;
        let q: number;
        if ('q' in k) {
          q = k.q;
          a1 = k[`a_${idx[0]}`] / q ** (idx[0] - 1);
        } else {
          const [i, j] = idx;
          const r = k[`a_${j}`] / k[`a_${i}`];
          q = Math.sign(r) * Math.abs(r) ** (1 / (j - i));
          expect((j - i) % 2, 'páratlan lépésköz: egyértelmű q').toBe(1);
          a1 = k[`a_${i}`] / q ** (i - 1);
        }
        const name = asked(t);
        const n = Number(name.slice(2));
        const want = name === 'q' ? q : name.startsWith('a_') ? a1 * q ** (n - 1) : (a1 * (q ** n - 1)) / (q - 1);
        close(ansVal(t), want, b);
      }
    }
  });
  it('sorozatok megadása', () => {
    for (const t of tasks('w12-sorozat-folytatas')) {
      const s = nums(body(t));
      const d = s[1] - s[0];
      const next = s.every((x, i) => i === 0 || x - s[i - 1] === d) ? s[3] + d : (s[3] * s[1]) / s[0];
      if (s[1] - s[0] !== d || !s.every((x, i) => i === 0 || x - s[i - 1] === d)) expect(s[2] / s[1]).toBe(s[1] / s[0]);
      expect(ansVal(t)).toBe(next);
    }
    for (const t of tasks('w12-sorozat-keplet')) {
      const formula = equationPart(t.body);
      const n = Number(body(t).match(/a_(\d+) = ___/)![1]);
      close(val(afterEq(formula).filter((x) => x !== ''), { n }), ansVal(t), body(t));
    }
  });
  it('térgeometria', () => {
    for (const t of tasks('w12-kocka')) {
      const b = body(t);
      const [x] = nums(b);
      const want = b.includes('V = ___') ? x ** 3 : b.includes('A = ___') ? 6 * x * x : b.includes('testátló') ? x * Math.sqrt(3) : b.includes('lapátló') ? x * Math.SQRT2 : Math.cbrt(x);
      close(ansVal(t), want, b);
    }
    for (const t of tasks('w12-teglatest')) {
      const b = body(t);
      const [x, y, z] = nums(b);
      const want = b.includes('V = ') ? x * y * z : b.includes('A = ') ? 2 * (x * y + y * z + x * z) : Math.hypot(x, y, z);
      close(ansVal(t), want, b);
    }
    for (const t of tasks('w12-henger')) {
      const b = body(t);
      const [r, m] = nums(b);
      const want = b.includes('V = ') ? Math.PI * r * r * m : b.includes('A = ') ? 2 * Math.PI * r * (r + m) : 2 * Math.PI * r * m;
      close(ansVal(t), want, b);
    }
    for (const t of tasks('w12-kup')) {
      const b = body(t);
      const [r, x] = nums(b);
      const a = b.includes('alkotó ') && !b.includes('alkotó =') ? x : Math.hypot(r, x);
      const m = Math.sqrt(a * a - r * r);
      expect(Number.isInteger(m)).toBe(true);
      const want = b.includes('V = ') ? (Math.PI * r * r * m) / 3 : b.includes('alkotó =') ? a : b.includes('palást') ? Math.PI * r * a : Math.PI * r * (r + a);
      close(ansVal(t), want, b);
    }
    for (const t of tasks('w12-gomb')) {
      const b = body(t);
      if (b.includes('r = ___')) {
        const r = ansVal(t);
        // body: ['Gömb, A = ', ...π-s érték, ' cm²;   r = ', blank]
        const k = val(t.body.slice(1, -2));
        close(k, b.startsWith('Gömb, A') ? 4 * Math.PI * r * r : (4 * Math.PI * r ** 3) / 3, b);
      } else {
        const [r] = nums(b);
        close(ansVal(t), b.includes('A = ') ? 4 * Math.PI * r * r : (4 * Math.PI * r ** 3) / 3, b);
      }
    }
    for (const t of tasks('w12-gula-hasab')) {
      const b = body(t);
      const [x, y] = nums(b.replace('_alap', '').replace('m_a', 'ma'));
      const want = b.includes('m_a') ? x * x + 2 * x * y : b.startsWith('Hasáb') ? x * y : (x * x * y) / 3;
      close(ansVal(t), want, b);
    }
    for (const t of tasks('w12-hasonlo-testek')) {
      const b = body(t);
      const ns = nums(b.replace(/_\d/g, ''));
      if (b.startsWith('Térfogat')) close(ansVal(t) ** 3, ns[0] / ns[1], b);
      else close(ansVal(t), b.includes('V_1') ? ns[0] ** 3 * ns[1] : ns[0] ** 2 * ns[1], b);
    }
  });
  it('statisztika, valószínűség, kombinatorika', () => {
    for (const t of tasks('w12-statisztika')) {
      const b = body(t);
      const pairs = [...b.matchAll(/(\d)-[a-zö]+: (\d+) db/g)].map((m) => [Number(m[1]), Number(m[2])]);
      const data = pairs.flatMap(([g, c]) => Array(c).fill(g) as number[]).sort((x, y) => x - y);
      const n = data.length;
      let want: number;
      if (b.includes('Átlag')) want = data.reduce((x, y) => x + y, 0) / n;
      else if (b.includes('Medián')) want = n % 2 ? data[(n - 1) / 2] : (data[n / 2 - 1] + data[n / 2]) / 2;
      else {
        const max = Math.max(...pairs.map((p) => p[1]));
        expect(pairs.filter((p) => p[1] === max)).toHaveLength(1);
        want = pairs.find((p) => p[1] === max)![0];
      }
      close(ansVal(t), want, b);
    }
    const two = (pred: (i: number, j: number) => boolean) => {
      let c = 0;
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (pred(i, j)) c++;
      return c / 36;
    };
    for (const t of tasks('w12-valoszinuseg')) {
      const b = body(t);
      let want: number;
      if (b.startsWith('P(A)')) want = 1 - nums(b)[0];
      else if (b.startsWith('A, B')) { const [p1, q1, p2, q2] = nums(b); want = (p1 / q1) * (p2 / q2); }
      else if (b.startsWith('Magyar')) {
        const ev = b.match(/P\((.*)\) =/)![1];
        // 4 szín × 8 figura (7, 8, 9, 10, alsó, felső, király, ász)
        const cards = ['piros', 'zöld', 'tök', 'makk'].flatMap((c) => ['7', '8', '9', '10', 'alsó', 'felső', 'király', 'ász'].map((f) => [c, f]));
        const pred: Record<string, (c: string[]) => boolean> = {
          piros: (c) => c[0] === 'piros', ász: (c) => c[1] === 'ász', 'piros ász': (c) => c[0] === 'piros' && c[1] === 'ász',
          'alsó, felső vagy király': (c) => ['alsó', 'felső', 'király'].includes(c[1]), 'nem piros': (c) => c[0] !== 'piros',
          'piros vagy zöld': (c) => c[0] === 'piros' || c[0] === 'zöld', 'hetes vagy nyolcas': (c) => c[1] === '7' || c[1] === '8',
        };
        want = cards.filter(pred[ev]).length / 32;
      } else {
        const ev = b.match(/P\((.*)\) =/)![1];
        const pred: Record<string, (i: number, j: number) => boolean> = {
          'két hatos': (i, j) => i === 6 && j === 6, 'legalább egy hatos': (i, j) => i === 6 || j === 6, 'egyik sem hatos': (i, j) => i !== 6 && j !== 6,
          'két egyforma': (i, j) => i === j, 'két különböző': (i, j) => i !== j,
        };
        want = two(pred[ev]);
      }
      close(ansVal(t), want, b);
    }
    for (const t of tasks('w12-varhato-ertek')) {
      const b = body(t);
      const ns = nums(b.replace('E(X)', ''));
      const want = b.startsWith('P(') ? (ns[0] * ns[1]) / ns[2] + (ns[3] * ns[4]) / ns[5] : ns.reduce((x, y) => x + y, 0) / ns.length;
      if (b.startsWith('P(')) close(ns[1] / ns[2] + ns[4] / ns[5], 1);
      close(ansVal(t), want, b);
    }
    for (const t of tasks('w12-kombinatorika')) {
      const b = body(t);
      const [x, y] = nums(b);
      const want = b.includes('padra') ? fact(x) : b.includes('könyvből') ? binom(x, y) : b.includes('körmérkőzés') ? binom(x, 2) : 3 ** x;
      expect(ansVal(t), b).toBe(want);
    }
  });
  it('százalék, kamat', () => {
    for (const t of tasks('w12-szazalek')) {
      const b = body(t);
      const ns = nums(b);
      let want: number;
      if (b.includes('-a: ')) want = (ns[0] * ns[1]) / 100;
      else if (b.includes('hány %')) want = (ns[0] / ns[1]) * 100;
      else if (b.includes('nő')) want = ns[0] * (1 + ns[1] / 100);
      else if (b.includes('csökken:')) want = ns[0] * (1 - ns[1] / 100);
      else want = ns[1] / (1 - ns[0] / 100);
      close(ansVal(t), want, b);
      expect(Number.isInteger(ansVal(t) * 100)).toBe(true);
    }
    for (const t of tasks('w12-kamat')) {
      const b = body(t);
      const ns = nums(b);
      const want = b.startsWith('Évi') ? ((1 + ns[0] / 100) ** ns[1] - 1) * 100 : ns[0] * (1 + ns[1] / 100) ** ns[2];
      close(ansVal(t), want, b);
    }
  });
  it('rendszerező összefoglalás', () => {
    for (const t of tasks('w12-egyenlet')) {
      if (body(t).startsWith('x² =')) {
        const [r1, r2] = rootsOf(t);
        for (const x of [r1, r2]) expect(holds(equationPart(t.body), { x })).toBe(true);
        expect(r1).toBe(-r2);
      } else expect(holds(equationPart(t.body), { x: ansVal(t) }), body(t)).toBe(true);
    }
    for (const t of tasks('w12-halmaz')) {
      const b = body(t);
      const [A, B, C] = nums(b);
      const want = b.includes('uniója') ? A + B - C : b.includes('Közös') ? A + B - C : A - C;
      expect(ansVal(t), b).toBe(want);
    }
    for (const t of tasks('w12-fuggveny')) {
      const b = body(t);
      const def = [...equationPart(t.body)];
      def[0] = (def[0] as string).replace('f(x) = ', '');
      const f = (x: number) => val(def.filter((n) => n !== ''), { x });
      if (b.includes('zérushely')) close(f(ansVal(t)), 0, b);
      else close(f(P(b.match(/f\((−?\d+)\) = ___/)![1])), ansVal(t), b);
    }
  });
});
