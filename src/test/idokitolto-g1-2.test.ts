import { describe, expect, it } from 'vitest';
import { inlineToText } from '@/lib/vectorPdf/inline';
import { GRADE1 } from '@/components/math/tools/idokitolto/engine/grade1';
import { GRADE2, clockText, roman, triangleFromSides } from '@/components/math/tools/idokitolto/engine/grade2';
import type { Task, TaskType } from '@/components/math/tools/idokitolto/engine/types';
import { makeRng, num } from '@/components/math/tools/idokitolto/engine/util';

const ALL = [...GRADE1, ...GRADE2];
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
const body = (t: Task) => inlineToText(t.body);
const answer = (t: Task) => inlineToText(t.answer);

/** Egyszerű alapműveleti kifejezés kiértékelése (mértékegységek nélkül). */
function evaluate(expr: string): number {
  const js = expr.replace(/\b(Ft|cm|dm|m|kg|dkg|l|dl|cl)\b/g, '').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/');
  if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error(`nem értékelhető: ${expr}`);
  return Function(`"use strict"; return (${js});`)() as number;
}

/** Római szám visszafejtése, a generátortól függetlenül. */
function fromRoman(s: string): number {
  const v: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = v[s[i]];
    const next = v[s[i + 1]] ?? 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}

describe('időkitöltő 1–2. osztály – általános', () => {
  it('mennyiség, azonosítók, témakörök', () => {
    for (const [list, g] of [[GRADE1, 1], [GRADE2, 2]] as const) {
      expect(list.length).toBeGreaterThanOrEqual(24);
      expect(list.length).toBeLessThanOrEqual(32);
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
    expect(distinct).toBeGreaterThanOrEqual(8);
  });
});

describe('időkitöltő 1–2. osztály – a megoldás helyes', () => {
  const plainEq = [
    'w1-osszeadas-10', 'w1-kivonas-10', 'w1-osszeadas-20', 'w1-kivonas-20', 'w1-tizes-atlepes', 'w1-harom-tag',
    'w2-kerek-tizesek', 'w2-osszeadas', 'w2-kivonas', 'w2-atlepes', 'w2-harom-tag', 'w2-szorzotabla', 'w2-osztas',
    'w1-penz', 'w2-penz', 'w1-mertekek',
  ];
  it.each(plainEq)('%s: kifejezés = válasz', (id) => {
    for (const t of tasks(id)) {
      const expr = body(t).replace(/ = ___( \S+)?$/, '');
      const v = evaluate(expr);
      expect(Number.isInteger(v) && v >= 0 && v <= 100, expr).toBe(true);
      expect(answer(t).split(' ')[0], expr).toBe(num(v));
    }
  });

  it('a tízesátlépéses feladatok tényleg átlépik a tízest, a többiek nem', () => {
    for (const t of tasks('w1-tizes-atlepes')) {
      const [a, op, b] = body(t).split(' ');
      const x = Number(a);
      const r = evaluate(`${a} ${op} ${b}`);
      expect(Math.floor(x / 10) !== Math.floor(r / 10), body(t)).toBe(true);
    }
    for (const id of ['w2-osszeadas', 'w2-kivonas']) {
      for (const t of tasks(id)) {
        const [a, , b] = body(t).split(' ');
        const r = evaluate(body(t).replace(/ = ___$/, ''));
        expect((Number(a) % 10) + (id === 'w2-osszeadas' ? 1 : -1) * (Number(b) % 10), body(t)).toBe(r % 10);
      }
    }
    for (const t of tasks('w2-atlepes')) {
      const [a, op] = body(t).split(' ');
      const r = evaluate(body(t).replace(/ = ___$/, ''));
      expect(op === '+' ? r % 10 < Number(a) % 10 : r % 10 > Number(a) % 10, body(t)).toBe(true);
    }
  });

  const holes = [
    'w1-potlas-10', 'w1-parok-10', 'w1-bontas', 'w1-potlas-20', 'w1-tizes-egyes',
    'w2-potlas', 'w2-szorzas-hianyzo', 'w2-osztas-hianyzo', 'w2-tizes-egyes',
  ];
  it.each(holes)('%s: behelyettesítve igaz', (id) => {
    for (const t of tasks(id)) {
      let text = body(t);
      if (text.includes('tízes')) {
        // „67 = ___ tízes ___ egyes”, „6 tízes 7 egyes = ___”
        const m = /(\d+) tízes (\d+) egyes/;
        if (text.startsWith('1 tízes') || /^\d+ tízes/.test(text)) {
          const [, tt, e] = text.match(m)!;
          expect(answer(t)).toBe(num(10 * Number(tt) + Number(e)));
        } else {
          const n = Number(text.split(' ')[0]);
          expect(answer(t)).toBe(`${Math.floor(n / 10)} tízes ${n % 10} egyes`);
        }
        continue;
      }
      text = text.replace('___', answer(t));
      const [l, r] = text.split(' = ');
      expect(evaluate(l), text).toBe(evaluate(r));
    }
  });

  const relations = ['w1-relacio-10', 'w1-relacio-20', 'w1-mertek-relacio', 'w2-relacio'];
  it.each(relations)('%s: a reláció jele helyes', (id) => {
    for (const t of tasks(id)) {
      const m = answer(t).match(/^(.+) ([<>=]) (.+)$/)!;
      expect(m, answer(t)).toBeTruthy();
      const [, l, s, r] = m;
      const d = evaluate(l) - evaluate(r);
      expect(s).toBe(d < 0 ? '<' : d > 0 ? '>' : '=');
      expect(body(t)).toBe(`${l} ▢ ${r}`);
    }
  });

  it('számszomszédok, tízesszomszédok', () => {
    for (const id of ['w1-szomszedok', 'w2-szomszedok']) {
      for (const t of tasks(id)) {
        const [a, b, c] = answer(t).split(/\s+/).map(Number);
        expect(b - a).toBe(1);
        expect(c - b).toBe(1);
        expect(a).toBeGreaterThanOrEqual(0);
        expect(c).toBeLessThanOrEqual(id === 'w1-szomszedok' ? 20 : 100);
      }
    }
    for (const t of tasks('w2-tizes-szomszed')) {
      const [lo, n, hi] = answer(t).split(' < ').map(Number);
      expect(lo % 10).toBe(0);
      expect(hi - lo).toBe(10);
      expect(lo < n && n < hi).toBe(true);
    }
  });

  it('sorozatok: számtani sorozat a számkörön belül', () => {
    for (const [id, max] of [['w1-sorozat', 20], ['w2-sorozat', 100]] as const) {
      for (const t of tasks(id)) {
        const seq = answer(t).split(', ').map(Number);
        expect(seq).toHaveLength(5);
        expect(body(t).startsWith(seq.slice(0, 3).join(', '))).toBe(true);
        const d = seq[1] - seq[0];
        expect(d).not.toBe(0);
        seq.forEach((v, i) => {
          expect(v).toBe(seq[0] + i * d);
          expect(v >= 0 && v <= max).toBe(true);
        });
      }
    }
  });

  it('páros-páratlan, kakukktojás, sorba rendezés, napok', () => {
    for (const t of tasks('w1-paros')) {
      const n = parseInt(body(t), 10);
      expect(answer(t)).toBe(n % 2 ? 'páratlan' : 'páros');
    }
    for (const t of tasks('w1-kakukk')) {
      const shown = body(t).split(':')[0].split(',').map((s) => Number(s.trim()));
      const odd = parseInt(answer(t), 10);
      expect(shown).toContain(odd);
      const rest = shown.filter((x) => x !== odd);
      expect(rest).toHaveLength(3);
      expect(new Set(rest.map((x) => x % 2)).size).toBe(1);
      expect(odd % 2).not.toBe(rest[0] % 2);
    }
    for (const t of tasks('w1-sorrend')) {
      const shown = body(t).split(':')[0].split(',').map((s) => Number(s.trim()));
      expect(answer(t)).toBe([...shown].sort((a, b) => a - b).join(' < '));
    }
    const days = ['hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap'];
    for (const t of tasks('w1-napok')) {
      const [day, rel] = body(t).split(':')[0].split(' ');
      const i = days.indexOf(day);
      expect(answer(t)).toBe(days[(i + (rel === 'után' ? 1 : 6)) % 7]);
    }
  });

  it('pöttyök: a válasz a rács pöttyeinek száma', () => {
    for (const t of tasks('w1-pottyok')) {
      expect(t.figure?.kind).toBe('dots');
      if (t.figure?.kind !== 'dots') continue;
      expect(answer(t)).toBe(num(t.figure.rows * t.figure.cols));
      expect(t.figure.rows * t.figure.cols).toBeLessThanOrEqual(20);
    }
    for (const t of tasks('w2-pottyok')) {
      if (t.figure?.kind !== 'dots') throw new Error('nincs pöttyrács');
      const { rows, cols } = t.figure;
      expect(answer(t)).toBe(`${rows} · ${cols} = ${rows * cols}`);
    }
    for (const t of tasks('w2-ismetelt')) {
      const terms = body(t).split(' = ')[0].split(' + ').map(Number);
      expect(answer(t)).toBe(`${terms.length} · ${terms[0]} = ${terms.length * terms[0]}`);
    }
  });

  it('szóval kifejezett többszörös, rész, bennfoglalás', () => {
    const k: Record<string, number> = { kétszerese: 2, háromszorosa: 3, négyszerese: 4, ötszöröse: 5, tízszerese: 10, fele: 2, harmada: 3, negyede: 4, ötöde: 5, tizede: 10 };
    for (const t of tasks('w2-tobbszoros')) {
      const [n, w] = body(t).split(':')[0].split(' ');
      expect(answer(t)).toBe(num(Number(n) * k[w]));
    }
    for (const t of tasks('w2-reszek')) {
      const [n, w] = body(t).split(':')[0].split(' ');
      expect(answer(t)).toBe(num(Number(n) / k[w]));
    }
    for (const t of tasks('w1-dupla-fele')) {
      const b = body(t);
      if (b.includes('fele')) expect(answer(t)).toBe(num(parseInt(b, 10) / 2));
      else expect(answer(t)).toBe(num(evaluate(b.replace(/ = ___$/, ''))));
    }
    for (const t of tasks('w2-bennfoglalas')) {
      const [a, ab] = (body(t).match(/\d+/g) ?? []).map(Number);
      expect(Number(answer(t)) * a).toBe(ab);
      expect(body(t)).toMatch(/(a|az) \d+ (a|az) \d+-b[ae]n\?/);
    }
  });

  it('római számok', () => {
    expect([1, 4, 9, 14, 19, 20, 40, 90, 99].map(roman)).toEqual(['I', 'IV', 'IX', 'XIV', 'XIX', 'XX', 'XL', 'XC', 'XCIX']);
    for (let n = 1; n <= 100; n++) expect(fromRoman(roman(n))).toBe(n);
    for (const t of tasks('w2-romai-olvas')) expect(Number(answer(t))).toBe(fromRoman(body(t).split(' = ')[0]));
    for (const t of tasks('w2-romai-ir')) expect(fromRoman(answer(t))).toBe(parseInt(body(t), 10));
    for (const t of tasks('w2-romai-muvelet')) {
      const [a, op, b] = body(t).split(' ');
      const v = op === '+' ? fromRoman(a) + fromRoman(b) : fromRoman(a) - fromRoman(b);
      expect(answer(t)).toBe(`${roman(v)} (${v})`);
      expect(v >= 1 && v <= 20).toBe(true);
    }
  });

  it('mértékváltás', () => {
    const f: Record<string, number> = { m: 100, dm: 10, cm: 1, kg: 100, dkg: 1, l: 100, dl: 10, cl: 1, óra: 60, perc: 1 };
    for (const t of tasks('w2-mertek-valtas')) {
      const [x, u] = body(t).split(' = ')[0].split(' ');
      const [y, v] = answer(t).split(' ');
      expect(Number(x) * f[u], body(t)).toBe(Number(y) * f[v]);
      expect(Number(y) <= 100 && Number(x) <= 100).toBe(true);
    }
    for (const t of tasks('w2-mertek-vegyes')) {
      const [x, u, r, v] = body(t).split(' = ')[0].split(' ');
      const [y, w] = answer(t).split(' ');
      expect(Number(x) * f[u] + Number(r) * f[v], body(t)).toBe(Number(y) * f[w]);
      expect(Number(y)).toBeLessThanOrEqual(100);
    }
  });

  it('óra: a válasz egyezik a mutatókkal', () => {
    for (const t of tasks('w1-ora')) {
      if (t.figure?.kind !== 'clock') throw new Error('nincs óra');
      expect(t.figure.m).toBe(0);
      expect(answer(t)).toBe(`${t.figure.h} óra`);
    }
    expect(clockText(7, 30)).toBe('fél 8 (7:30)');
    expect(clockText(12, 15)).toBe('negyed 1 (12:15)');
    expect(clockText(11, 45)).toBe('háromnegyed 12 (11:45)');
    for (const t of tasks('w2-ora')) {
      if (t.figure?.kind !== 'clock') throw new Error('nincs óra');
      expect(answer(t)).toBe(clockText(t.figure.h, t.figure.m));
      expect(answer(t)).toContain(`(${t.figure.h}:${String(t.figure.m).padStart(2, '0')})`);
    }
  });

  it('síkidomok: a csúcsok száma és a név megfelel az ábrának', () => {
    const sides = (t: Task) => (t.figure?.kind === 'polygon' ? t.figure.pts.length : -1);
    for (const t of tasks('w1-csucsok')) expect(answer(t)).toBe(`${sides(t)} csúcs`);
    for (const t of tasks('w2-sikidom')) expect(answer(t)).toBe(`${sides(t)} oldal, ${sides(t)} csúcs`);
    for (const t of tasks('w1-sikidom-nev')) {
      if (t.figure?.kind !== 'polygon') throw new Error('nincs ábra');
      const p = t.figure.pts;
      const d = (i: number) => Math.hypot(p[(i + 1) % p.length][0] - p[i][0], p[(i + 1) % p.length][1] - p[i][1]);
      if (p.length === 3) expect(answer(t)).toBe('háromszög');
      else {
        // téglalap/négyzet: minden szög derékszög
        for (let i = 0; i < 4; i++) {
          const a = p[i];
          const b = p[(i + 1) % 4];
          const c = p[(i + 2) % 4];
          expect(Math.abs((b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]))).toBeLessThan(1e-9);
        }
        expect(answer(t)).toBe(Math.abs(d(0) - d(1)) < 1e-9 ? 'négyzet' : 'téglalap');
      }
    }
  });

  it('körbejárás: az ábra hű, a válasz az oldalak összege', () => {
    for (const t of tasks('w2-korbe')) {
      const f = t.figure!;
      if (f.kind === 'rect') {
        const total = 2 * (f.a + f.b);
        expect(answer(t)).toBe(`${total} cm`);
        expect(inlineToText(f.la)).toBe(`${f.a} cm`);
        if (f.a !== f.b) expect(inlineToText(f.lb)).toBe(`${f.b} cm`);
        continue;
      }
      if (f.kind !== 'polygon') throw new Error('váratlan ábra');
      const labels = (f.sides ?? []).map((s) => parseInt(inlineToText(s.text), 10));
      f.pts.forEach((p, i) => {
        const q = f.pts[(i + 1) % 3];
        expect(Math.hypot(q[0] - p[0], q[1] - p[1])).toBeCloseTo(labels[i], 9);
      });
      expect(f.pts[2][1]).toBeGreaterThan(0);
      expect(answer(t)).toBe(`${labels.reduce((a, b) => a + b, 0)} cm`);
    }
    const tri = triangleFromSides(5, 4, 3);
    expect(tri[2][0]).toBeCloseTo(0, 9);
    expect(tri[2][1]).toBeCloseTo(4, 9);
  });

  it('számegyenes: a betűk helye és a válasz egyezik', () => {
    for (const id of ['w1-szamegyenes', 'w2-szamegyenes']) {
      for (const t of tasks(id)) {
        if (t.figure?.kind !== 'numberline') throw new Error('nincs számegyenes');
        const f = t.figure;
        const [l0, l1] = f.labels.map((l) => Number(inlineToText(l.text)));
        const step = (l1 - l0) / (f.labels[1].i - f.labels[0].i);
        const value = (i: number) => l0 + (i - f.labels[0].i) * step;
        const [a, b] = f.points.map((p) => value(p.i));
        expect(answer(t)).toBe(`A = ${a},   B = ${b}`);
        for (const p of f.points) expect(f.labels.some((l) => l.i === p.i)).toBe(false);
      }
    }
  });
});
