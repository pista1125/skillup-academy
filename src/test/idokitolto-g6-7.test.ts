import { describe, expect, it } from 'vitest';
import type { Inline } from '@/lib/vectorPdf/types';
import { inlineToText } from '@/lib/vectorPdf/inline';
import type { CoordFigure, PolygonFigure, Task, TaskType } from '@/components/math/tools/idokitolto/engine/types';
import { GRADE6 } from '@/components/math/tools/idokitolto/engine/grade6';
import { GRADE7 } from '@/components/math/tools/idokitolto/engine/grade7';
import { makeRng, num } from '@/components/math/tools/idokitolto/engine/util';

const N = 250;
const ALL = [...GRADE6, ...GRADE7];
const type = (id: string): TaskType => {
  const t = ALL.find((x) => x.id === id);
  if (!t) throw new Error(`nincs ilyen típus: ${id}`);
  return t;
};
const samples = (id: string, seed = 17): Task[] => {
  const rng = makeRng(seed);
  return Array.from({ length: N }, () => type(id).gen(rng));
};

// ─── Kifejezések kiértékelése a lapon látható alakból ─────────────────────
const MARK = '@';

/** A matematikai sor JS-kifejezéssé alakítva (tört és hatvány zárójelezve). */
function toJs(nodes: Inline): string {
  let out = '';
  for (const n of nodes) {
    if (typeof n === 'string') {
      out += n.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/')
        .replace(/,(?=\d)/g, '.').replace(/²/g, '**2').replace(/³/g, '**3');
      continue;
    }
    if (n.t === 'frac') {
      if (/\d$/.test(out)) out += '+'; // vegyes szám
      out += `((${toJs(n.n)})/(${toJs(n.d)}))`;
    } else if (n.t === 'sup') out += `((${toJs(n.base)})**(${toJs(n.exp)}))`;
    else if (n.t === 'sqrt') out += `Math.sqrt(${toJs(n.of)})`;
    else out += MARK;
  }
  return out;
}

function evalJs(expr: string, vars: Record<string, number> = {}): number {
  let s = expr.replace(/(?<![A-Za-z.])([a-z])(?![A-Za-z])/g, (m, v: string) => (v in vars ? `(${vars[v]})` : m));
  s = s.replace(/(\d|\))\s*\(/g, '$1*(');
  if (!/^[\d\s+\-*/().]+$/.test(s)) throw new Error(`nem értékelhető: ${expr} → ${s}`);
  return Function(`"use strict"; return (${s});`)() as number;
}

/** A válasz első alakja (a fracAnswer „7/3 = 2 1/3” alakjából az első rész). */
function firstForm(nodes: Inline): Inline {
  const i = nodes.findIndex((n) => typeof n === 'string' && n.includes(' = '));
  return i < 0 ? nodes : nodes.slice(0, i);
}

const VARS = [{ x: 2, a: 3, b: 5, y: 7 }, { x: -3, a: -2, b: 4, y: 1 }];

/** „kifejezés = ___” alakú feladat: a bal oldal értéke egyezik a válaszéval. */
function checkExpr(task: Task) {
  const body = toJs(task.body);
  expect(body.endsWith(` = ${MARK}`), body).toBe(true);
  const left = body.slice(0, -` = ${MARK}`.length);
  const answer = toJs(firstForm(task.answer));
  for (const vars of VARS) {
    const [a, b] = [evalJs(answer, vars), evalJs(left, vars)];
    expect(Math.abs(a - b), `${left} = ${answer}`).toBeLessThanOrEqual(1e-9 * Math.max(1, Math.abs(b)));
  }
}

/** Behelyettesítés a kitöltendő helyre, majd az egyenlőség két oldala egyezik. */
function checkFill(task: Task, fill: string) {
  const [left, right] = toJs(task.body).replace(MARK, `(${fill})`).split(' = ');
  for (const vars of VARS) expect(evalJs(left, vars), `${left} = ${right}`).toBeCloseTo(evalJs(right, vars), 9);
}

const nums = (s: string, grouped = false) => ((grouped ? s.replace(/(\d) (?=\d{3}\b)/g, '$1') : s).match(/−?\d+(?:,\d+)?/g) ?? []).map((x) => Number(x.replace('−', '-').replace(',', '.')));
const text = (x: Inline) => inlineToText(x);

// ─── Geometria ────────────────────────────────────────────────────────────
type V = [number, number];
const angleAt = (p: V, a: V, b: V) => {
  const u = [a[0] - p[0], a[1] - p[1]];
  const v = [b[0] - p[0], b[1] - p[1]];
  return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))) * 180) / Math.PI;
};
const polyAngle = (f: PolygonFigure, i: number) => {
  const n = f.pts.length;
  return angleAt(f.pts[i], f.pts[(i - 1 + n) % n], f.pts[(i + 1) % n]);
};
const area = (pts: V[]) => Math.abs(pts.reduce((s, p, i) => s + p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1], 0)) / 2;
const degLabel = (t?: Inline) => (t ? Number(text(t).replace('°', '')) : NaN);

describe('időkitöltő 6–7. – általános', () => {
  it('a típusok száma és azonosítói rendben', () => {
    expect(GRADE6.length).toBeGreaterThanOrEqual(30);
    expect(GRADE7.length).toBeGreaterThanOrEqual(30);
    expect(GRADE6.every((t) => t.grade === 6 && t.id.startsWith('w6-'))).toBe(true);
    expect(GRADE7.every((t) => t.grade === 7 && t.id.startsWith('w7-'))).toBe(true);
    for (const g of [GRADE6, GRADE7]) {
      const groups = new Set(g.map((t) => t.group));
      expect(groups.size).toBeGreaterThanOrEqual(5);
      expect(groups.size).toBeLessThanOrEqual(9);
    }
    for (const t of ALL) {
      expect(t.title.length, t.id).toBeLessThanOrEqual(40);
      expect((t.instruction ?? '').length, t.id).toBeLessThanOrEqual(40);
      expect(t.id).toMatch(/^w[67]-[a-z0-9-]+$/);
    }
  });

  it.each(ALL.map((t) => [t.id, t] as const))('%s: rövid, tiszta szövegű, elég változatos', (_id, t) => {
    const rng = makeRng(3);
    const keys = new Set<string>();
    for (let i = 0; i < 400; i++) {
      const task = t.gen(rng);
      keys.add(task.key);
      const body = text(task.body);
      expect(body.length, body).toBeLessThanOrEqual(60);
      for (const s of [body, text(task.answer)]) {
        expect(s).not.toMatch(/NaN|undefined|Infinity|null/);
        expect(s).not.toMatch(/-\d/);
        expect(s).not.toMatch(/\d\.\d/);
        expect(s).not.toMatch(/[∠⊥∥∈∉∞△∪∩⊂∅½¼ⁿ₂]/);
      }
    }
    expect(keys.size, t.id).toBeGreaterThanOrEqual(t.id === 'w6-szimmetriatengely' ? 14 : t.id === 'w7-valoszinuseg' ? 25 : 20);
  });
});

describe('időkitöltő 6–7. – a megoldások helyesek', () => {
  const exprTypes = [
    'w6-egesz-szorzas', 'w6-egesz-osztas', 'w6-egesz-sorrend', 'w6-tort-szorzas', 'w6-tort-osztas', 'w6-tort-egesz',
    'w6-tizedes-szorzas', 'w6-tizedes-osztas', 'w6-tort-tizedes',
    'w7-rac-osszeadas', 'w7-rac-szorzas', 'w7-rac-tizedes', 'w7-hatvany-ertek', 'w7-normalalak', 'w7-primtenyezo',
    'w7-osszevonas', 'w7-zarojelfelbontas',
  ];
  it.each(exprTypes)('%s: a kifejezés értéke egyezik a válasszal', (id) => {
    for (const task of samples(id)) checkExpr(task);
  });

  it('w7-negyzetszam', () => {
    for (const task of samples('w7-negyzetszam')) {
      if (text(task.body).startsWith('___')) {
        const n = Number(text(task.answer));
        expect(n * n).toBe(nums(text(task.body))[0]);
      } else checkExpr(task);
    }
  });

  it('hiányzó számos egyenlőségek (w6-egesz-hianyzo, w7-kiemeles)', () => {
    for (const task of samples('w6-egesz-hianyzo')) checkFill(task, toJs(task.answer));
    for (const task of samples('w7-kiemeles')) checkFill(task, toJs(task.answer));
  });

  it('w7-hatvany-azonossag: a kitevő helyes', () => {
    for (const task of samples('w7-hatvany-azonossag')) {
      const ans = task.answer[0];
      if (typeof ans === 'string' || ans.t !== 'sup') throw new Error('hatvány a válasz');
      checkFill(task, toJs(ans.exp));
    }
  });

  it('egyenletek: a megoldás kielégíti az egyenletet', () => {
    for (const id of ['w7-egyenlet-egylepes', 'w7-egyenlet-ketlepes', 'w7-egyenlet-ketoldal']) {
      for (const task of samples(id)) {
        const [lhs, rhs] = toJs(task.body).split(/\s{3,}x = /)[0].split(' = ');
        const x = evalJs(toJs(task.answer).replace('x = ', ''));
        expect(Number.isInteger(x)).toBe(true);
        expect(evalJs(lhs, { x }), `${lhs} = ${rhs}, x = ${x}`).toBeCloseTo(evalJs(rhs, { x }), 9);
      }
    }
  });

  it('w7-helyettesites és w7-hozzarendeles', () => {
    for (const task of samples('w7-helyettesites')) {
      const m = /^(.*),  ha x = (.*)/.exec(toJs(task.body))!;
      const x = evalJs(m[2].split('/')[0]);
      expect(evalJs(toJs(task.answer))).toBeCloseTo(evalJs(m[1], { x }), 9);
    }
    for (const task of samples('w7-hozzarendeles')) {
      const m = /^x → (.*),\s+(\S+) → (\S+)$/.exec(toJs(task.body))!;
      const ans = evalJs(toJs(task.answer));
      const [x, y] = m[2] === MARK ? [ans, evalJs(m[3])] : [evalJs(m[2]), ans];
      expect(evalJs(m[1], { x })).toBe(y);
    }
  });

  it('oszthatóság', () => {
    for (const task of samples('w6-oszthato')) {
      const [n, k] = nums(text(task.body));
      expect(text(task.answer)).toBe(n % k === 0 ? 'igen' : 'nem');
    }
    for (const task of samples('w6-szamjegy')) {
      const s = text(task.body);
      const k = Number(/osztható (\d)/.exec(s)![1]);
      const d = Number(text(task.answer));
      const at = (x: number) => Number(s.split(' ')[0].replace('▢', String(x)));
      expect(at(d) % k).toBe(0);
      for (let x = 0; x < d; x++) expect(at(x) % k).not.toBe(0);
    }
    for (const task of samples('w6-maradek')) {
      const [a, b] = nums(text(task.body));
      expect(Number(text(task.answer))).toBe(a % b);
    }
    for (const task of samples('w6-osztok')) {
      const [n] = nums(text(task.body));
      const ds = nums(text(task.answer));
      expect(ds).toEqual(Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0));
    }
    for (const task of samples('w6-tobbszoros')) {
      const [k, lo, hi] = nums(text(task.body));
      const xs = nums(text(task.answer));
      expect(xs.length).toBeGreaterThan(0);
      expect(xs).toEqual(Array.from({ length: hi - lo - 1 }, (_, i) => lo + 1 + i).filter((x) => x % k === 0));
    }
    const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
    for (const id of ['w6-lnko', 'w6-lkkt', 'w7-lnko-lkkt']) {
      for (const task of samples(id)) {
        const s = text(task.body);
        const [a, b] = nums(s);
        const g = gcd(a, b);
        expect(Number(text(task.answer)), s).toBe(s.startsWith('(') ? g : (a * b) / g);
      }
    }
  });

  it('törtek: reciprok, törtrész', () => {
    for (const task of samples('w6-reciprok')) {
      const x = evalJs(toJs(task.body).split(' reciproka')[0]);
      expect(x * evalJs(toJs(firstForm(task.answer)))).toBeCloseTo(1, 9);
    }
    for (const task of samples('w6-tortresz-vissza')) {
      const [p, q, part] = nums(text(task.body));
      expect((Number(text(task.answer)) * p) / q).toBe(part);
    }
  });

  it('arány, százalék', () => {
    for (const task of samples('w6-arany')) {
      const [a, b] = nums(text(task.body));
      const [p, q] = nums(text(task.answer));
      expect(a * q).toBe(b * p);
      expect(gcd2(p, q)).toBe(1);
    }
    for (const task of samples('w6-aranyos-osztas')) {
      const [total, p, q] = nums(text(task.body));
      const [x, y] = nums(text(task.answer));
      expect(x + y).toBe(total);
      expect(x * q).toBe(y * p);
    }
    for (const task of samples('w6-egyenes-aranyossag')) {
      const [a, price, b] = nums(text(task.body));
      expect(nums(text(task.answer))[0]).toBeCloseTo((price / a) * b, 9);
    }
    for (const id of ['w6-szazalek', 'w7-szazalekertek']) {
      for (const task of samples(id)) {
        const [n, p] = nums(text(task.body));
        expect(nums(text(task.answer))[0]).toBeCloseTo((n * p) / 100, 9);
      }
    }
    for (const task of samples('w6-szazalek-tort')) {
      const body = toJs(task.body);
      if (body.includes('%')) {
        const v = body.startsWith('((') ? evalJs(body.split(' = ')[0]) : Number(body.split('%')[0]) / 100;
        const a = body.startsWith('((') ? Number(text(task.answer).replace('%', '')) / 100 : evalJs(toJs(task.answer));
        expect(a).toBeCloseTo(v, 9);
      }
    }
    for (const task of samples('w7-alap')) {
      const [p, v] = nums(text(task.body));
      expect((Number(nums(text(task.answer))[0]) * p) / 100).toBeCloseTo(v, 9);
    }
    for (const task of samples('w7-szazalekalap')) {
      const [b, , a] = nums(text(task.body));
      expect(nums(text(task.answer))[0]).toBeCloseTo((a / b) * 100, 9);
    }
    for (const task of samples('w7-szazalek-valtozas')) {
      const s = text(task.body);
      const [n, p] = nums(s);
      const f = s.includes('több') ? 1 + p / 100 : 1 - p / 100;
      expect(nums(text(task.answer))[0]).toBeCloseTo(n * f, 9);
      expect(Number.isInteger(nums(text(task.answer))[0])).toBe(true);
    }
    for (const task of samples('w7-forditott-aranyossag')) {
      const [a, x, b] = nums(text(task.body));
      expect(nums(text(task.answer))[0] * b).toBe(a * x);
    }
  });

  it('kerület, terület, térfogat, mértékegységek', () => {
    for (const task of samples('w6-teglalap')) {
      const f = task.figure!;
      if (f.kind !== 'rect') throw new Error('téglalap');
      const [K, T] = nums(text(task.answer));
      expect(K).toBeCloseTo(2 * (f.a + f.b), 9);
      expect(T).toBeCloseTo(f.a * f.b, 9);
      expect(nums(text(f.la))[0]).toBe(f.a);
      expect(nums(text(f.lb))[0]).toBe(f.b);
    }
    for (const task of samples('w6-negyzet-vissza')) {
      const s = text(task.body);
      const g = nums(s)[0];
      const a = s.includes('T =') && s.indexOf('T =') < s.indexOf('K =') ? Math.sqrt(g) : g / 4;
      const ans = nums(text(task.answer))[0];
      expect(ans).toBe(s.indexOf('T =') < s.indexOf('K =') ? 4 * a : a * a);
    }
    for (const task of samples('w6-teglatest-terfogat')) {
      const s = text(task.body);
      const xs = nums(s);
      const v = s.startsWith('Kocka') ? xs[0] ** 3 : xs[0] * xs[1] * xs[2];
      expect(nums(text(task.answer))[0]).toBe(v);
    }
    for (const task of samples('w6-teglatest-felszin')) {
      const s = text(task.body);
      const [a, b, c] = nums(s);
      const A = s.startsWith('Kocka') ? 6 * a * a : 2 * (a * b + b * c + a * c);
      expect(nums(text(task.answer))[0]).toBe(A);
    }
    const factors: Record<string, number> = { m3: 1000, dm3: 1, cm3: 0.001, l: 1, dl: 0.1, ml: 0.001, hl: 100, m2: 100, dm2: 1, cm2: 0.01, ha: 1e6 };
    const unit = (s: string) => s.replace('³', '3').replace('²', '2');
    for (const id of ['w6-urmertek', 'w7-mertekegyseg']) {
      for (const task of samples(id)) {
        const m = /^(\S+(?: \d{3})*) (\S+) = ___ (\S+)$/.exec(text(task.body))!;
        const from = nums(m[1], true)[0] * factors[unit(m[2])];
        const to = nums(text(task.answer), true)[0] * factors[unit(m[3])];
        expect(to, text(task.body)).toBeCloseTo(from, 9);
      }
    }
    for (const task of samples('w7-hasab')) {
      const xs = nums(text(task.body));
      const ans = nums(text(task.answer))[0];
      if (text(task.body).startsWith('T')) expect(ans).toBe(xs[0] * xs[1]);
      else expect(ans * xs[1]).toBe(xs[0]);
    }
    for (const id of ['w7-kor-kerulet', 'w7-kor-terulet']) {
      for (const task of samples(id)) {
        const f = task.figure!;
        if (f.kind !== 'circle') throw new Error('kör');
        const r = f.mode === 'd' ? nums(text(f.label))[0] / 2 : nums(text(f.label))[0];
        const want = id === 'w7-kor-kerulet' ? 2 * r * 3.14 : r * r * 3.14;
        expect(nums(text(task.answer))[0]).toBeCloseTo(want, 6);
      }
    }
  });

  it('területek: az ábra hű, a válasz egyezik a sokszög területével', () => {
    for (const id of ['w7-haromszog-terulet', 'w7-paralelogramma', 'w7-trapez']) {
      for (const task of samples(id)) {
        const f = task.figure as PolygonFigure;
        const T = nums(text(task.answer))[0];
        expect(T, id).toBeCloseTo(area(f.pts), 9);
        const a = f.sides!.find((s) => s.i === 0)!;
        expect(nums(text(a.text))[0]).toBeCloseTo(Math.hypot(f.pts[1][0] - f.pts[0][0], f.pts[1][1] - f.pts[0][1]), 9);
        const h = (f.extra ?? []).find((e) => e.text);
        if (h) expect(nums(text(h.text!))[0]).toBeCloseTo(Math.abs(h.to[1] - h.from[1]), 9);
        if (id === 'w7-trapez') expect(f.pts[2][1]).toBe(f.pts[3][1]);
        if (id === 'w7-haromszog-terulet' && f.angles?.[0]?.right) expect(polyAngle(f, 0)).toBeCloseTo(90, 9);
      }
    }
  });

  it('szögek: a rajz szögei egyeznek a feliratokkal és a válasszal', () => {
    for (const task of samples('w6-szogfajta')) {
      const f = task.figure as PolygonFigure | undefined;
      const ans = text(task.answer);
      const x = f ? (f.angles![0].right ? 90 : degLabel(f.angles![0].text)) : nums(text(task.body))[0];
      if (f) expect(polyAngle(f, 1)).toBeCloseTo(x, 6);
      const want = x < 90 ? 'hegyesszög' : x === 90 ? 'derékszög' : x < 180 ? 'tompaszög' : x === 180 ? 'egyenesszög' : x < 360 ? 'homorúszög' : 'teljesszög';
      expect(ans).toBe(want);
    }
    for (const task of samples('w6-mellekszog')) {
      const f = task.figure as PolygonFigure;
      const a = degLabel(f.angles![0].text);
      expect(polyAngle(f, 1)).toBeCloseTo(a, 6);
      expect(polyAngle(f, 3)).toBeCloseTo(nums(text(task.answer))[0], 6);
      expect(polyAngle(f, 1) + polyAngle(f, 3)).toBeCloseTo(180, 6);
    }
    for (const task of samples('w6-csucsszog')) {
      const f = task.figure as PolygonFigure;
      const [beta, gamma] = nums(text(task.answer));
      expect(polyAngle(f, 1)).toBeCloseTo(degLabel(f.angles![0].text), 6);
      expect(polyAngle(f, 5)).toBeCloseTo(beta, 6);
      expect(polyAngle(f, 3)).toBeCloseTo(gamma, 6);
    }
    for (const task of samples('w6-potszog')) {
      const s = text(task.body);
      expect(nums(s)[0] + nums(text(task.answer))[0]).toBe(s.includes('pótszöge') ? 90 : 180);
    }
    for (const id of ['w7-haromszog-szog', 'w7-egyenlo-szaru']) {
      for (const task of samples(id)) {
        const f = task.figure as PolygonFigure;
        const real = [0, 1, 2].map((i) => polyAngle(f, i));
        expect(real.reduce((a, b) => a + b, 0)).toBeCloseTo(180, 6);
        for (const a of f.angles!) {
          if (a.right) expect(real[a.i]).toBeCloseTo(90, 6);
          else if (text(a.text!).includes('°')) expect(real[a.i]).toBeCloseTo(degLabel(a.text), 6);
          else expect(real[a.i]).toBeCloseTo(nums(text(task.answer))[0], 6);
        }
        if (id === 'w7-egyenlo-szaru') {
          const [A, B, C] = f.pts;
          expect(Math.hypot(C[0] - A[0], C[1] - A[1])).toBeCloseTo(Math.hypot(C[0] - B[0], C[1] - B[1]), 9);
        }
      }
    }
  });

  it('sokszögek: szögösszeg, átlók, szimmetria', () => {
    const names: Record<string, number> = { négyszög: 4, ötszög: 5, hatszög: 6, hétszög: 7, nyolcszög: 8, kilencszög: 9, tízszög: 10, tizenkétszög: 12, tizenötszög: 15, tizennyolcszög: 18, húszszög: 20, háromszög: 3 };
    const nOf = (s: string) => {
      const w = s.toLowerCase().match(/(\d+-szög|[a-zéíőöüűáóú]+szög)/)![1];
      return w.includes('-') ? Number(w.split('-')[0]) : names[w];
    };
    for (const task of samples('w7-sokszog-szogek')) {
      const s = text(task.body);
      const ans = nums(text(task.answer))[0];
      if (s.startsWith('Szögösszeg')) expect((ans - 2) * 180).toBe(nums(s)[0]);
      else if (s.startsWith('Szabályos')) expect(ans).toBeCloseTo(((nOf(s) - 2) * 180) / nOf(s), 9);
      else expect(ans).toBe((nOf(s) - 2) * 180);
    }
    for (const task of samples('w7-atlok')) {
      const s = text(task.body);
      const n = nOf(s);
      expect(nums(text(task.answer))[0]).toBe(s.includes('egy csúcsból') ? n - 3 : (n * (n - 3)) / 2);
    }
  });

  it('koordináta-rendszer: a pontok a rácson belül, a válasz egyezik', () => {
    const inside = (f: CoordFigure) => {
      expect(f.x[1] - f.x[0]).toBeLessThanOrEqual(10);
      expect(f.y[1] - f.y[0]).toBeLessThanOrEqual(8);
      for (const p of f.points ?? []) {
        expect(p.x).toBeGreaterThanOrEqual(f.x[0]);
        expect(p.x).toBeLessThanOrEqual(f.x[1]);
        expect(p.y).toBeGreaterThanOrEqual(f.y[0]);
        expect(p.y).toBeLessThanOrEqual(f.y[1]);
      }
    };
    for (const task of samples('w6-tukrozes')) {
      const f = task.figure as CoordFigure;
      const af = task.answerFigure as CoordFigure;
      inside(f);
      inside(af);
      const A = f.points![0];
      const axisX = text(task.body).startsWith('x');
      expect(text(task.answer)).toBe(`A'(${num(axisX ? A.x : -A.x)}; ${num(axisX ? -A.y : A.y)})`);
    }
    for (const task of samples('w7-koordinata')) {
      const f = task.figure as CoordFigure;
      inside(f);
      const [A, B] = f.points!;
      expect(text(task.answer)).toBe(`A(${num(A.x)}; ${num(A.y)}),   B(${num(B.x)}; ${num(B.y)})`);
    }
  });

  it('statisztika, valószínűség', () => {
    for (const id of ['w6-atlag', 'w7-atlag']) {
      for (const task of samples(id)) {
        const xs = nums(text(task.body));
        expect(nums(text(task.answer))[0]).toBeCloseTo(xs.reduce((a, b) => a + b, 0) / xs.length, 9);
      }
    }
    for (const task of samples('w6-atlag-hianyzo')) {
      const [a, b, m] = nums(text(task.body));
      const c = nums(text(task.answer))[0];
      expect(c).toBeGreaterThan(0);
      expect(a + b + c).toBe(3 * m);
    }
    for (const task of samples('w6-modusz')) {
      const xs = nums(text(task.body));
      const count = (v: number) => xs.filter((x) => x === v).length;
      const m = nums(text(task.answer))[0];
      expect(xs.every((x) => x === m || count(x) < count(m))).toBe(true);
    }
    for (const task of samples('w7-median')) {
      const xs = nums(text(task.body)).sort((a, b) => a - b);
      const n = xs.length;
      const med = n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2;
      expect(nums(text(task.answer))[0]).toBe(med);
    }
    for (const task of samples('w7-valoszinuseg')) {
      const p = evalJs(toJs(firstForm(task.answer)));
      expect(p).toBeGreaterThanOrEqual(0);
      expect(p).toBeLessThanOrEqual(1);
      const s = text(task.body);
      if (s.includes('golyó')) {
        const [r, b] = nums(s);
        expect(p).toBeCloseTo((s.includes('; piros') ? r : b) / (r + b), 9);
      }
    }
  });

  it('összehasonlítás: a reláció helyes', () => {
    for (const task of samples('w7-rac-relacio')) {
      const i = task.body.findIndex((n) => typeof n !== 'string' && n.t === 'blank');
      const l = evalJs(toJs(task.body.slice(0, i)));
      const r = evalJs(toJs(task.body.slice(i + 1)));
      const sign = text(task.answer).match(/ ([<>=]) /)![1];
      expect(sign).toBe(l < r ? '<' : l > r ? '>' : '=');
    }
  });
});

const gcd2 = (a: number, b: number): number => (b ? gcd2(b, a % b) : a);
