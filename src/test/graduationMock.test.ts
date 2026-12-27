import { describe, expect, it } from 'vitest';
import { parseNumber, scoreAnswer } from '@/components/math/admission/mock/check';
import { GRAD_MOCK_EXAMS } from '@/components/math/graduation/mock/registry';
import { choiceTasks, defaultExcluded, scoreMock, stagesOf } from '@/components/math/graduation/mock/session';
import { gradItemKey, gradMockKey, gradMockMax, gradMockParts, gradTaskMax, type GradMockExam } from '@/components/math/graduation/mock/types';
import { gradTopicRows } from '@/components/math/graduation/mock/GradMockResult';
import { findSubtopic } from '@/components/math/graduation/registry';
import { isForGradLevel } from '@/components/math/graduation/types';
import { gradAttemptLabel, gradExamLevel } from '@/components/math/graduation/progress/GraduationProgressPanel';

/** Minden tétel hibátlan megoldása. */
const perfect = (e: GradMockExam) => {
  const answers: Record<string, string> = {};
  const self: Record<string, boolean[]> = {};
  e.tasks.forEach((t, i) =>
    t.items.forEach((it) => {
      const k = gradItemKey(i + 1, it);
      const a = it.answer;
      if (a.kind === 'self') self[k] = a.rubric.map(() => true);
      else if (a.kind === 'choice') answers[k] = String(a.correct);
      else if (a.kind === 'number') answers[k] = String(Array.isArray(a.value) ? a.value[0] : a.value);
      else if (a.kind === 'text') answers[k] = a.accept[0];
      else if (a.kind === 'point') answers[k] = `(${a.x}; ${a.y})`;
      else answers[k] = a.values.join('; ');
    }),
  );
  return { answers, self };
};

describe('próbaérettségi – szerkezet', () => {
  for (const e of GRAD_MOCK_EXAMS) {
    const pts = e.tasks.map(gradTaskMax);
    const sum = (ns: number[]) => ns.reduce((s, n) => s + pts[n - 1], 0);
    it(`${gradMockKey(e)}: a hivatalos pontszerkezet`, () => {
      const parts = gradMockParts(e);
      if (e.level === 'kozep') {
        expect(e.tasks).toHaveLength(18);
        expect(parts.map((p) => sum(p.tasks))).toEqual([30, 36, 51]);
        expect(pts.slice(15)).toEqual([17, 17, 17]);
      } else {
        expect(e.tasks).toHaveLength(9);
        expect(parts.map((p) => sum(p.tasks))).toEqual([51, 80]);
        expect(pts.slice(4)).toEqual([16, 16, 16, 16, 16]);
      }
    });
    it(`${gradMockKey(e)}: javítókulcsok, altémák, végeredmények`, () => {
      e.tasks.forEach((t, i) => {
        expect(new Set(t.items.map((x) => x.id)).size).toBe(t.items.length);
        for (const it of t.items) {
          const at = `${i + 1}. ${it.id})`;
          if (it.answer.kind === 'self') expect(it.answer.rubric.reduce((s, x) => s + x.points, 0), at).toBe(it.points);
          const found = findSubtopic(it.subtopic);
          expect(found, `${at} ${it.subtopic}`).toBeTruthy();
          expect(isForGradLevel(found!.subtopic.levels, e.level) && isForGradLevel(found!.topic.levels, e.level), `${at} ${it.subtopic} szintje`).toBe(true);
          if (it.finals) expect(it.answer.kind, at).toBe('self');
        }
      });
    });
    it(`${gradMockKey(e)}: hibátlan megoldás = maximális pont, a nem választott feladat nem számít`, () => {
      const s = perfect(e);
      for (const n of choiceTasks(e)) {
        const r = scoreMock(e, 'full', { ...s, excluded: n });
        expect(r.total).toBe(gradMockMax(e, 'full'));
        expect(r.taskPoints[n - 1]).toBeNull();
      }
    });
  }
  it('középszint: két szakasz, az I. rész külön is írható', () => {
    const e = GRAD_MOCK_EXAMS.find((x) => x.level === 'kozep')!;
    expect(stagesOf(e, 'full').map((s) => s.minutes)).toEqual([45, 135]);
    const r = scoreMock(e, 'part1', { ...perfect(e), excluded: null });
    expect(r.total).toBe(30);
    expect(r.taskPoints.slice(12).every((x) => x === null)).toBe(true);
  });
  it('jelölés nélkül az üresen hagyott, különben az utolsó feladat marad ki', () => {
    const e = GRAD_MOCK_EXAMS.find((x) => x.level === 'kozep')!;
    expect(defaultExcluded(e, { answers: {}, finals: {} })).toBe(18);
    expect(defaultExcluded(e, { answers: {}, finals: { '16.c#0': '30', '18.a#0': '387' } })).toBe(17);
  });
});

describe('próbaérettségi – eredmények', () => {
  it('a profil felismeri a szintet és a nevet', () => {
    expect(gradExamLevel('proba_1_emelt')).toBe('emelt');
    expect(gradAttemptLabel({ examKey: 'proba_1_kozep', mode: 'part1' })).toBe('1. próbaérettségi (I. rész)');
    expect(gradAttemptLabel({ examKey: '2024_maj_kozep', mode: 'full' })).toBe('OH 2024. május');
  });
  it('témakörönkénti összesítés: a kihagyott feladat nem számít bele', () => {
    const e = GRAD_MOCK_EXAMS.find((x) => x.level === 'emelt')!;
    const r = scoreMock(e, 'full', { ...perfect(e), excluded: 9 });
    const rows = gradTopicRows([
      { exam: e, attempt: { id: 'x', examKey: gradMockKey(e), mode: 'full', ...r, taskMax: e.tasks.map(gradTaskMax), max: 115, startedAt: null, finishedAt: '', durationSec: null, overtime: false } },
    ]);
    expect(rows.reduce((s, x) => s + x.max, 0)).toBe(115);
    expect(rows.every((x) => x.got === x.max)).toBe(true);
  });
});

/** A feladatok eredményeinek független újraszámolása. */
describe('próbaérettségi – számszerű ellenőrzés', () => {
  const item = (key: string, n: number, id: string) => GRAD_MOCK_EXAMS.find((e) => gradMockKey(e) === key)!.tasks[n - 1].items.find((x) => x.id === id)!;
  const finals = (key: string, n: number, id: string) => item(key, n, id).finals!.map((f) => f.value);
  const near = (got: number[], want: number[], digits = 3) => {
    expect(got).toHaveLength(want.length);
    got.forEach((g, i) => expect(g).toBeCloseTo(want[i], digits));
  };
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

  it('középszint', () => {
    const K = 'proba_1_kozep';
    expect(scoreAnswer(item(K, 1, '').answer as never, range(1, 18).filter((d) => 18 % d === 0 && 24 % d !== 0).join('; '), 2).points).toBe(2);
    expect(item(K, 5, '').answer).toMatchObject({ value: 3 ** -2 });
    expect(parseNumber('1/9')).toBe(1 / 9);
    expect(item(K, 10, '').answer).toMatchObject({ accept: expect.arrayContaining([(45).toString(2)]) });
    const evens = range(1000, 9999).filter((x) => /^[1-5]{4}$/.test(String(x)) && new Set(String(x)).size === 4 && x % 2 === 0).length;
    expect(item(K, 11, '').answer).toMatchObject({ value: evens });
    const dice = range(1, 6).flatMap((a) => range(1, 6).map((b) => a * b));
    near(finals(K, 12, ''), [dice.filter((x) => x >= 20).length / 36]);
    const books = [2, 4, 5, 4, 3, 2].flatMap((c, v) => Array<number>(c).fill(v));
    const mean = books.reduce((a, b) => a + b) / 20;
    near(finals(K, 14, 'a'), [mean, Math.sqrt(books.reduce((s, x) => s + (x - mean) ** 2, 0) / 20)]);
    near(finals(K, 14, 'b'), [(books[4] + books[5]) / 2, (books[9] + books[10]) / 2, (books[14] + books[15]) / 2]);
    near(finals(K, 14, 'c'), [(9 * 8) / (20 * 19)]);
    near(finals(K, 16, 'c'), [Math.abs(8 * 8 - 1 * 4) / 2]);
    expect(Math.round((1.2e6 * 1.06 ** 5) / 1000) * 1000).toBe(finals(K, 17, 'a')[0]);
    expect(range(1, 50).find((n) => 1.06 ** n >= 2)).toBe(finals(K, 17, 'b')[0]);
    const saved = (n: number) => range(0, n - 1).reduce((s, i) => s + 20000 + 1500 * i, 0);
    expect(saved(24)).toBe(finals(K, 17, 'c')[0]);
    expect(range(1, 50).find((n) => saved(n) >= 500000)).toBe(finals(K, 17, 'd')[0]);
    near(finals(K, 18, 'a'), [(Math.PI * 10 * 37) / 3], 2);
    near(finals(K, 18, 'b'), [(7 * Math.PI * Math.sqrt(101) + 9 * Math.PI) / 0.88 / 10]);
    near(finals(K, 18, 'd'), [1 - 0.96 ** 8]);
  });

  it('emelt szint', () => {
    const E = 'proba_1_emelt';
    // hitel: hónapról hónapra szimulálva
    const months = (t: number) => {
      let debt = 15e6;
      let n = 0;
      while (debt > 0.5 && n < 1000) {
        debt = debt * 1.006 - t;
        n++;
      }
      return n;
    };
    const q = 1.006 ** 180;
    expect(Math.round((15e6 * q * 0.006) / (q - 1))).toBe(finals(E, 2, 'a')[0]);
    expect(months(150000)).toBe(finals(E, 2, 'b')[0]);
    const cos = (deg: number) => Math.cos((deg * Math.PI) / 180);
    for (const x of finals(E, 3, 'b')) expect(x * x + 225 - 30 * x * cos(60)).toBeCloseTo(169);
    near(finals(E, 3, 'c'), [(161 * Math.sqrt(3)) / 4], 2);
    near(finals(E, 4, 'c'), [0.98 ** 50 + 50 * 0.02 * 0.98 ** 49]);
    expect(range(1, 100).find((n) => 1 - 0.95 ** n >= 0.95)).toBe(finals(E, 4, 'd')[0]);
    const f = (x: number) => x ** 3 - 9 * x ** 2 + 24 * x - 16;
    const N = 3000;
    near(finals(E, 5, 'c'), [range(0, N - 1).reduce((s, i) => s + f(1 + (3 * (i + 0.5)) / N) * (3 / N), 0)]);
    expect([f(2), f(4)]).toEqual([4, 0]);
    expect(range(1, 60).every((n) => (n ** 3 + 5 * n) % 6 === 0)).toBe(true);
    const divs = range(1, 7200).filter((d) => 7200 % d === 0);
    expect([divs.length, divs.filter((d) => Number.isInteger(Math.sqrt(d))).length]).toEqual(finals(E, 6, 'b'));
    const pairs = range(1, 60).flatMap((x) => range(x + 1, 60).filter((y) => gcd(12 * x, 12 * y) === 12 && 12 * x * y === 720));
    expect(pairs).toHaveLength(finals(E, 6, 'c')[0]);
    near(finals(E, 7, 'a'), [(64 * Math.sqrt(3)) / 3]);
    const per = (n: number) => range(0, n - 1).reduce((s, i) => s + 24 / 2 ** i, 0);
    expect(range(1, 50).find((n) => per(n) > 47.9)).toBe(finals(E, 7, 'b')[0]);
    expect(range(1, 2000).find((n) => Math.abs((3 * n - 1) / (n + 2) - 3) < 0.01 - 1e-12)).toBe(finals(E, 7, 'd')[0]);
    const match = (xs: number[]): number[][][] => (xs.length ? xs.slice(1).flatMap((b) => match(xs.slice(1).filter((x) => x !== b)).map((m) => [[xs[0], b], ...m])) : [[]]);
    const all = match(range(1, 8));
    expect(all).toHaveLength(finals(E, 8, 'c')[0]);
    near(finals(E, 8, 'd'), [all.filter((m) => m.every(([a, b]) => a > 3 || b > 3)).length / all.length]);
    near(finals(E, 9, 'a'), [6 * Math.PI * (6 + Math.sqrt(180))]);
    const vol = (x: number) => x * x * Math.PI * (12 - 2 * x);
    const bestR = range(1, 599).map((i) => i / 100).reduce((a, b) => (vol(b) > vol(a) ? b : a));
    near(finals(E, 9, 'c'), [bestR, 12 - 2 * bestR]);
  });

  const solveAll = (g: (x: number) => number, a: number, b: number, step = 1e-3) => {
    // gyökök előjelváltással és felezéssel (az érintő gyököket nem látja)
    const out: number[] = [];
    for (let x = a + step / 3; x < b; x += step) {
      let [lo, hi] = [x, x + step];
      if (!(g(lo) * g(hi) < 0)) continue;
      for (let i = 0; i < 60; i++) {
        const m = (lo + hi) / 2;
        if (g(lo) * g(m) <= 0) hi = m;
        else lo = m;
      }
      out.push(lo);
    }
    return out;
  };
  const value = (key: string, n: number, id: string) => (item(key, n, id).answer as { value: number }).value;
  const rad = (d: number) => (d * Math.PI) / 180;

  it('2. középszint', () => {
    const K = 'proba_2_kozep';
    expect(item(K, 1, '').answer).toMatchObject({ values: range(-5, 10).filter((x) => x >= -2 && x < 5 && x > 1 && x <= 8) });
    expect(value(K, 2, 'a') * 10 ** value(K, 2, 'b')).toBeCloseTo(3e5 * 500);
    expect((5 * 14 + value(K, 3, '')) / 6).toBe(15);
    const [x, y] = [value(K, 4, 'a'), value(K, 4, 'b')];
    expect([3 * x + 2 * y, 5 * x - y]).toEqual([16, 18]);
    expect(10 ** 2 + value(K, 5, '') ** 2).toBe(26 ** 2);
    const q = (t: number) => t * t - 6 * t + 5;
    expect(Math.min(...range(-100, 100).map((t) => q(t / 10)))).toBeCloseTo(value(K, 6, 'b'));
    expect(q(value(K, 6, 'a'))).toBe(value(K, 6, 'b'));
    expect((27 ** 5 * 81) / 3 ** 10).toBe(3 ** value(K, 7, ''));
    expect(value(K, 9, 'b')).toBe(Math.hypot(7 - 1, 6 + 2));
    expect(value(K, 10, '')).toBe(range(0, 511).filter((n) => new Set([n >> 6, (n >> 3) & 7, n & 7]).size === 3).length);
    near(finals(K, 11, ''), [(1.2 ** 3 - 1) * 100]);
    near(finals(K, 12, ''), [Math.sqrt(6.5 ** 2 - 2.5 ** 2), (Math.atan2(6, 2.5) * 180) / Math.PI], 2);
    near(solveAll((t) => Math.abs(2 * t - 3) - t - 3, -20, 20), finals(K, 13, 'a'));
    near(solveAll((t) => 3 * 9 ** t - 28 * 3 ** t + 9, -5, 5), finals(K, 13, 'b'));
    // trapéz koordinátákkal
    const P = { A: [0, 0], B: [50, 0], C: [38, 16], D: [12, 16] };
    expect([Math.hypot(12, 16), P.C[0] - P.D[0]]).toEqual([20, 26]);
    const v = Object.values(P);
    const area = Math.abs(v.reduce((sum, p, i) => sum + p[0] * v[(i + 1) % 4][1] - v[(i + 1) % 4][0] * p[1], 0)) / 2;
    near(finals(K, 14, 'a'), [area]);
    near(finals(K, 14, 'b'), [(Math.atan2(16, 12) * 180) / Math.PI, 180 - (Math.atan2(16, 12) * 180) / Math.PI], 2);
    near(finals(K, 14, 'c'), [Math.hypot(...(P.C as [number, number]))]);
    near(finals(K, 14, 'd'), [(area / 500 ** 2) * 1e4]);
    const n = [36, 48, 24, 12];
    near(finals(K, 15, 'a'), n.map((k) => (k / 120) * 360));
    near(finals(K, 15, 'b'), [n.flatMap((k, i) => Array<number>(k).fill([12, 25, 15, 10][i])).reduce((a, b) => a + b) / 120]);
    near(finals(K, 15, 'c'), [100 * (12 / 120 - 9 / 150), 100 * (12 / 120 / (9 / 150) - 1)], 2);
    const duos = range(0, 23).flatMap((a) => range(a + 1, 23).map((b) => [a, b]));
    near(finals(K, 15, 'd'), [duos.filter(([a, b]) => a < 15 && b >= 15).length / duos.length]);
    const h = (t: number) => -0.5 * t * t + 3 * t;
    near(finals(K, 16, 'a'), [h(1)]);
    near(solveAll(h, 0.5, 20), finals(K, 16, 'b'));
    const top = range(0, 600).map((i) => i / 100).reduce((a, b) => (h(b) > h(a) ? b : a));
    near(finals(K, 16, 'c'), [h(top), top]);
    near(solveAll((t) => h(t) - 4, 0, 6), finals(K, 16, 'd'));
    let cl = 1.5;
    let day = 0;
    while (cl >= 0.5) {
      cl *= 0.88;
      day++;
    }
    expect(day).toBe(finals(K, 16, 'e')[0]);
    near(finals(K, 17, 'a'), [(4 * 8 * Math.hypot(3, 4)) / 2]);
    near(finals(K, 17, 'b'), [(Math.atan(3 / 4) * 180) / Math.PI], 2);
    expect(Math.ceil((80 * 14 * 1.05) / 240)).toBe(finals(K, 17, 'd')[0]);
    const flags = range(0, 3 ** 6 - 1).map((k) => k.toString(3).padStart(6, '0')).filter((w) => [...w].sort().join('') === '000112');
    expect(flags).toHaveLength(finals(K, 17, 'e')[0]);
    near(finals(K, 17, 'f'), [flags.filter((w) => w.includes('11')).length / flags.length]);
    const rows = range(0, 19).map((i) => 18 + 2 * i);
    near(finals(K, 18, 'a'), [rows[19], rows.reduce((a, b) => a + b)]);
    expect(range(0, 620).filter((a) => 3500 * a + 2000 * (620 - a) === 1900000).flatMap((a) => [a, 620 - a])).toEqual(finals(K, 18, 'b'));
    expect(range(0, 1800).filter((t) => t % 12 === 0 && t % 18 === 0 && t % 30 === 0)).toHaveLength(finals(K, 18, 'c')[0]);
  });

  it('3. középszint', () => {
    const K = 'proba_3_kozep';
    const [ab, aOnly] = [value(K, 1, 'a'), value(K, 1, 'b')];
    expect([aOnly + ab, aOnly + 11]).toEqual([14, 19]);
    expect(6 * value(K, 2, '')).toBe(4 * 9);
    expect(value(K, 3, '')).toBe(range(1, 8).flatMap((a) => range(a + 1, 8)).length - 5);
    expect(2 ** (3 * value(K, 4, '') - 1)).toBe(32);
    for (const t of [1, 2, 7]) expect((t * t - 25) / (t * t + 5 * t)).toBeCloseTo((t - 5) / t);
    expect((50 * 30 * value(K, 8, '')) / 1000).toBe(24);
    // az átlók felezőpontja közös
    const C = item(K, 9, 'b').answer as { x: number; y: number };
    expect(item(K, 9, 'a').answer).toMatchObject({ x: (C.x - 2) / 2, y: (C.y + 1) / 2 });
    expect(item(K, 9, 'a').answer).toMatchObject({ x: (4 - 1) / 2, y: (3 + 5) / 2 });
    expect(value(K, 10, '')).toBe(range(0, 511).filter((m) => m.toString(2).replace(/0/g, '').length === 3).length);
    near(finals(K, 11, ''), [100 - 100 * 0.7 * 0.85]);
    near(finals(K, 12, ''), [range(1, 40).filter((x) => x % 4 === 0 || x % 5 === 0).length / 40]);
    near(solveAll((t) => (2 * t - 1) * (t + 3) - (t * t + 4 * t + 9), -20, 20), finals(K, 13, 'a'));
    const [book, pen] = finals(K, 13, 'b');
    expect(3 * book + 5 * pen).toBe(2950);
    expect(5 * 0.8 * book + 2 * 1.1 * pen).toBeCloseTo(2504);
    // a telek koordinátákkal
    const cx = (60 * Math.tan(rad(75))) / (Math.tan(rad(48)) + Math.tan(rad(75)));
    const cy = cx * Math.tan(rad(48));
    near(finals(K, 14, 'a'), [Math.hypot(cx, cy), Math.hypot(60 - cx, cy)], 2);
    near(finals(K, 14, 'b'), [30 * cy], 1);
    near(finals(K, 14, 'c'), [Math.hypot(cx - 30, cy)], 2);
    // az adatok a feladat táblázatából
    const line = (name: string) => [...GRAD_MOCK_EXAMS.find((e) => gradMockKey(e) === K)!.tasks[14].intro.split(`| ${name} járat |`)[1].split('\n')[0].matchAll(/\d+/g)].map((m) => +m[0]);
    const [A, B] = [line('A'), line('B')];
    expect([A.length, B.length]).toEqual([10, 10]);
    const avg = (xs: number[]) => xs.reduce((a, b) => a + b) / xs.length;
    const sd = (xs: number[]) => Math.sqrt(avg(xs.map((x) => (x - avg(xs)) ** 2)));
    near(finals(K, 15, 'a'), [avg(A), avg(B), sd(A), sd(B)]);
    const sorted = [...B].sort((a, b) => a - b);
    near(finals(K, 15, 'b'), [(sorted[4] + sorted[5]) / 2, Math.max(...A) - Math.min(...A), Math.max(...B) - Math.min(...B)]);
    expect(avg([...B, finals(K, 15, 'c')[0]])).toBe(5);
    const days = range(0, 9).flatMap((i) => range(i + 1, 9).map((j) => [B[i], B[j]]));
    near(finals(K, 15, 'd'), [days.filter((d) => d.every((x) => x >= 5)).length / days.length]);
    const codes = range(0, 999).map((n) => [...String(n).padStart(3, '0')].map(Number));
    expect(codes.filter((c) => new Set(c).size < 3)).toHaveLength(finals(K, 16, 'a')[0]);
    expect(codes.filter(([a, b, c]) => a * b * c === 12)).toHaveLength(finals(K, 16, 'b')[0]);
    const both = finals(K, 16, 'c')[0];
    expect(52 + 45 - both + 11).toBe(90);
    const one = 52 + 45 - 2 * both;
    near(finals(K, 16, 'd'), [(one * (one - 1)) / (90 * 89)]);
    const perms = (xs: number[]): number[][] => (xs.length ? xs.flatMap((x) => perms(xs.filter((y) => y !== x)).map((p) => [x, ...p])) : [[]]);
    expect(perms(range(1, 5)).filter((p) => p.indexOf(1) < p.indexOf(2))).toHaveLength(finals(K, 16, 'e')[0]);
    const can = Math.PI * 16 * 11;
    near(finals(K, 17, 'a'), [can], 2);
    const surface = 2 * Math.PI * 16 + 8 * Math.PI * 11;
    near(finals(K, 17, 'b'), [surface, Math.floor(200000 / (surface * 1.08))], 2);
    near(finals(K, 17, 'c'), [100 * (1 - (12 * can) / (24 * 32 * 11))], 2);
    near(finals(K, 17, 'd'), [Math.hypot(24, 32, 11)]);
    expect((finals(K, 17, 'e')[0] / 11) ** 3).toBeCloseTo(0.5);
    const andris = range(0, 19).map((i) => 12 + 1.5 * i);
    near(finals(K, 18, 'a'), [andris[19], andris.reduce((a, b) => a + b)]);
    const bea = range(0, 19).map((i) => 10 * 1.08 ** i);
    expect(Math.round(bea.reduce((a, b) => a + b))).toBe(finals(K, 18, 'b')[0]);
    expect(bea.findIndex((x) => x > 30) + 1).toBe(finals(K, 18, 'c')[0]);
    near(finals(K, 18, 'd'), [(10.5 * 320) / 60, 3600 / 320]);
    const weeks = range(0, 127).map((m) => m.toString(2).padStart(7, '0'));
    expect(weeks.filter((w) => w.replace(/0/g, '').length === 3 && !w.includes('11'))).toHaveLength(finals(K, 18, 'e')[0]);
  });

  it('4. középszint', () => {
    const K = 'proba_4_kozep';
    const g = value(K, 1, 'a');
    expect(g).toBe(gcd(84, 120));
    expect(value(K, 1, 'b')).toBe(range(1, 2000).find((x) => x % 84 === 0 && x % 120 === 0));
    expect((96 - value(K, 2, '')) / value(K, 2, '')).toBeCloseTo(3 / 5);
    for (const t of [0, 1, 5]) expect((3 * t - 2) ** 2).toBe(9 * t * t + value(K, 3, 'a') * t + value(K, 3, 'b'));
    const [d, a1] = [value(K, 4, 'a'), value(K, 4, 'b')];
    expect([a1 + 2 * d, a1 + 7 * d]).toEqual([11, 31]);
    expect((value(K, 5, '') - 2) * 180).toBe(1440);
    near([value(K, 6, 'a'), value(K, 6, 'b'), value(K, 6, 'c')], [1 / Math.cbrt(8), Math.sqrt(12) * Math.sqrt(3), (Math.log(4) + Math.log(9)) / Math.log(6)]);
    expect(value(K, 8, '')).toBe(Math.max(...range(-50, 50).filter((x) => 10 - 2 * x >= 0)));
    expect(value(K, 9, '')).toBe(range(10, 99).filter((x) => Math.floor(x / 10) + (x % 10) === 9).length);
    near(finals(K, 10, ''), [(8 * Math.sqrt(17 ** 2 - 8 ** 2)) / 2]);
    near(finals(K, 11, ''), [(84 / 35) * 120]);
    expect([5, 15, 45, 135, 405, 1215].reduce((a, b) => a + b)).toBe(finals(K, 12, '')[0]);
    const f = (t: number) => Math.abs(t + 2) - 3;
    const ys = range(-600, 400).map((i) => f(i / 100));
    near(finals(K, 13, 'b'), [...solveAll(f, -6, 4), Math.min(...ys), Math.max(...ys)]);
    // a 4 az intervallum végpontja, ezért kicsit tágabb tartományon keresünk
    near(solveAll((t) => f(t) - t / 2 - 1, -6, 4.5), finals(K, 13, 'c'));
    const [A, B, C] = [[1, 1], [5, 3], [-3, 9]];
    const v = (p: number[], q: number[]) => [q[0] - p[0], q[1] - p[1]];
    const dot = (p: number[], q: number[]) => p[0] * q[0] + p[1] * q[1];
    expect(dot(v(A, B), v(A, C))).toBe(finals(K, 14, 'a')[0]);
    expect(Math.abs(v(A, B)[0] * v(A, C)[1] - v(A, B)[1] * v(A, C)[0]) / 2).toBe(finals(K, 14, 'b')[0]);
    expect(dot([1, finals(K, 14, 'c')[0]], v(B, C))).toBeCloseTo(0);
    const [u, w, rr] = finals(K, 14, 'd');
    for (const p of [A, B, C]) expect(Math.hypot(p[0] - u, p[1] - w)).toBeCloseTo(rr);
    const inSets = range(1, 30).map((n) => [n % 3 === 0, n % 2 === 1, 30 % n === 0]);
    const cnt = (...s: number[]) => inSets.filter((m) => m.every((x, i) => x === s.includes(i))).length;
    expect([cnt(0), cnt(1), cnt(2), cnt(0, 1), cnt(0, 2), cnt(1, 2), cnt(0, 1, 2)]).toEqual([3, 8, 2, 3, 2, 2, 2]);
    expect(cnt()).toBe(finals(K, 15, 'b')[0]);
    near(finals(K, 15, 'c'), [inSets.filter((m) => m.filter(Boolean).length === 2).length / 30]);
    const pairs = range(1, 30).flatMap((a) => range(a + 1, 30).map((b) => a * b));
    near(finals(K, 15, 'd'), [pairs.filter((x) => x % 2 === 1).length / pairs.length]);
    const T = (t: number) => 20 + 70 * 0.93 ** t;
    near(finals(K, 16, 'a'), [T(0), T(10)]);
    near(solveAll((t) => T(t) - 40, 0, 60), finals(K, 16, 'b'));
    expect(Math.round((8e5 * 1.055 ** 4) / 1000) * 1000).toBe(finals(K, 16, 'd')[0]);
    expect(range(1, 2000).find((p) => 8e5 * (1 + p / 1e4) ** 4 >= 1e6)! / 100).toBe(finals(K, 16, 'e')[0]);
    // siló: a térfogat szeletekből, a magasság a kúp csúcsától mérve
    const radius = (z: number) => (z < 4 ? (3 * z) / 4 : z < 12 ? 3 : Math.sqrt(Math.max(0, 9 - (z - 12) ** 2)));
    const vol = range(0, 14999).reduce((s, i) => s + Math.PI * radius((i + 0.5) / 1000) ** 2 * 0.001, 0);
    near(finals(K, 17, 'a'), [vol], 1);
    const skin = 2 * Math.PI * 3 * 8 + 2 * Math.PI * 9 + Math.PI * 3 * Math.hypot(3, 4);
    near(finals(K, 17, 'b'), [skin, Math.ceil((2 * skin) / 7 / 5)], 2);
    expect(Math.ceil((vol * 0.85 * 0.75) / 24)).toBe(finals(K, 17, 'c')[0]);
    near(finals(K, 17, 'd'), [(2 * Math.atan(3 / 4) * 180) / Math.PI], 2);
    const n = [6, 10, 14, 7, 3];
    expect(n.reduce((a, b) => a + b)).toBe(40);
    near(finals(K, 18, 'b'), [n.reduce((s, k, i) => s + k * (2 * i + 1), 0) / 40]);
    const classOf = n.flatMap((k, i) => Array<number>(k).fill(i));
    expect(item(K, 18, 'c').answer).toMatchObject({ correct: classOf[19] });
    expect(classOf[20]).toBe(classOf[19]);
    // minden hatpontú gráf, amelyben az első öt pont fokszáma 5, 4, 3, 2, 1
    const edges = range(0, 5).flatMap((a) => range(a + 1, 5).map((b) => [a, b]));
    const sixth = range(0, 2 ** 15 - 1).flatMap((m) => {
      const deg = [0, 0, 0, 0, 0, 0];
      edges.forEach(([a, b], i) => {
        if ((m >> i) & 1) {
          deg[a]++;
          deg[b]++;
        }
      });
      return deg.slice(0, 5).join() === '5,4,3,2,1' ? [deg[5]] : [];
    });
    expect(sixth).toEqual(finals(K, 18, 'd'));
    const perms = (xs: number[]): number[][] => (xs.length ? xs.flatMap((x) => perms(xs.filter((y) => y !== x)).map((p) => [x, ...p])) : [[]]);
    const seats = perms(range(1, 6));
    const next = seats.filter((p) => Math.abs(p.indexOf(1) - p.indexOf(2)) === 1).length;
    expect(next).toBe(finals(K, 18, 'e')[0]);
    near(finals(K, 18, 'f'), [1 - next / seats.length]);
  });

  it('5. középszint', () => {
    const K = 'proba_5_kozep';
    expect(value(K, 1, '')).toBe(range(0, 31).length);
    expect(value(K, 2, 'a') * 10 ** value(K, 2, 'b')).toBeCloseTo(6e7 * 4e-3);
    const seven = [4, 9, 7, 4, 6, 12, 10].sort((a, b) => a - b);
    expect(value(K, 3, 'a')).toBe(seven[3]);
    expect(seven.filter((x) => x === value(K, 3, 'b'))).toHaveLength(2);
    expect((value(K, 4, '') * 4) / 2).toBe(14);
    expect(value(K, 5, '') / 12).toBe(39 / (6 + 8 + 12));
    const sum = item(K, 8, 'a').answer as { x: number; y: number };
    expect([sum.x, sum.y]).toEqual([2 * 3 - 2, 2 * -1 + 5]);
    expect(value(K, 8, 'b')).toBe(Math.hypot(sum.x, sum.y));
    for (const id of ['a', 'b']) {
      const p = item(K, 9, id).answer as { x: number; y: number };
      expect(3 * p.x + 4 * p.y).toBe(24);
      expect(id === 'a' ? p.y : p.x).toBe(0);
    }
    near(finals(K, 10, ''), [(4 / 3) * Math.PI * Math.sqrt(144 / 4) ** 3], 2);
    expect(range(0, 60).filter((x) => 38 + x === 3 * (8 + x))).toEqual(finals(K, 11, ''));
    const bits = (n: number) => range(0, 2 ** n - 1).map((m) => m.toString(2).replace(/0/g, '').length);
    near(finals(K, 12, ''), [bits(4).filter((h) => h === 2).length / 16]);
    near(solveAll((t) => 2 ** (t + 2) + 2 ** t - 40, -10, 10), finals(K, 13, 'a'));
    const ok = (t: number) => (1 / 3) ** (2 * t - 5) >= 27 - 1e-9;
    expect([ok(1), ok(1.01), ok(-5)]).toEqual([true, false, true]);
    expect(range(-50, 50).filter((t) => t * t + t - 6 <= 0 && ok(t))).toHaveLength(finals(K, 13, 'c')[0]);
    const triples = range(-60, 60).map((d) => [12 - d, 12, 12 + d]).filter(([a, b, c]) => a * (c + 2) === b * b && a !== 0);
    expect(triples).toEqual([[18, 12, 6], [8, 12, 16]]);
    expect(finals(K, 14, 'a')).toEqual([triples[0][1]]);
    expect(range(1, 200).find((n) => range(0, n - 1).reduce((s, i) => s + 8 + 4 * i, 0) > 1000)).toBe(finals(K, 14, 'b')[0]);
    const oct = range(0, 7).map((i) => [5 * Math.cos((i * Math.PI) / 4), 5 * Math.sin((i * Math.PI) / 4)]);
    near(finals(K, 15, 'a'), [oct.reduce((s, p, i) => s + p[0] * oct[(i + 1) % 8][1] - oct[(i + 1) % 8][0] * p[1], 0) / 2], 2);
    near(finals(K, 15, 'b'), [oct.reduce((s, p, i) => s + Math.hypot(p[0] - oct[(i + 1) % 8][0], p[1] - oct[(i + 1) % 8][1]), 0)], 2);
    expect(range(0, 7).flatMap((a) => range(a + 1, 7).filter((b) => b - a > 1 && b - a < 7))).toHaveLength(finals(K, 15, 'c')[0]);
    near(finals(K, 15, 'd'), [(6 * 6 * rad(135)) / 2, 6 * rad(135) + 12], 2);
    // medence: a térfogat keresztmetszetekből
    const pool = range(0, 2499).reduce((s, i) => s + (1.2 + (0.8 * (i + 0.5)) / 2500) * 12 * 0.01, 0);
    near(finals(K, 16, 'a'), [pool]);
    near(finals(K, 16, 'b'), [(3 * 16) / 4, (pool * 1000) / (3 * 16 * 60)]);
    const tiles = (2 * pool) / 12 + 12 * 1.2 + 12 * 2 + 12 * Math.hypot(25, 0.8);
    near(finals(K, 16, 'c'), [tiles, Math.ceil((tiles * 1.1) / 1.5)], 2);
    near(finals(K, 16, 'd'), [100 * 0.85 ** 4], 1);
    // a B osztály adatai a feladat szövegéből
    const task17 = GRAD_MOCK_EXAMS.find((e) => gradMockKey(e) === K)!.tasks[16];
    const B = [...task17.intro.split('pontszámaik:')[1].matchAll(/\d+/g)].map((m) => +m[0]).sort((a, b) => a - b);
    expect(B).toHaveLength(12);
    const boxA = (task17.figure as unknown as { props: { boxes: Record<string, number>[] } }).props.boxes[0];
    near(finals(K, 17, 'a'), [boxA.med, boxA.max - boxA.min, boxA.q3 - boxA.q1]);
    const five = [(B[2] + B[3]) / 2, (B[5] + B[6]) / 2, (B[8] + B[9]) / 2];
    near(finals(K, 17, 'b'), five);
    const drawn = (item(K, 17, 'b').solutionFigure as unknown as { props: { boxes: Record<string, number>[] } }).props.boxes[1];
    expect([drawn.min, drawn.q1, drawn.med, drawn.q3, drawn.max]).toEqual([B[0], ...five, B[11]]);
    near(finals(K, 17, 'd'), [bits(5).filter((h) => h >= 4).length / 32]);
    const two = range(0, 11).flatMap((a) => range(a + 1, 11).map((b) => Math.max(B[a], B[b])));
    near(finals(K, 17, 'e'), [two.filter((m) => m >= 30).length / two.length]);
    const debt = (t: number, n: number) => range(1, n).reduce((d) => d * 1.01 - t, 2e6);
    near(finals(K, 18, 'a'), [debt(100000, 2)]);
    const [pay, extra] = finals(K, 18, 'b');
    expect(Math.abs(debt(pay, 24))).toBeLessThan(14); // a fél forintos kerekítésből legfeljebb ennyi marad
    expect(extra).toBe(24 * pay - 2e6);
    const income = (x: number) => x * (40 - 4 * x);
    const grid = range(0, 1000).map((i) => i / 100);
    const best = grid.reduce((a, b) => (income(b) > income(a) ? b : a));
    near(finals(K, 18, 'c'), [best, income(best)]);
    near(solveAll((x) => income(x) - 84, 0, 10), finals(K, 18, 'd'));
    const ids = range(0, 24).filter((m) => Math.floor(m / 5) !== m % 5).length * range(0, 99).filter((m) => Math.floor(m / 10) + (m % 10) === 5).length;
    expect(ids).toBe(finals(K, 18, 'e')[0]);
  });

  it('2. emelt szint', () => {
    const E = 'proba_2_emelt';
    near(solveAll((t) => Math.sqrt(2 * t + 3) - Math.sqrt(t - 2) - 2, 2, 60), finals(E, 1, 'a'));
    const ok = range(1, 2000).map((i) => i / 100).filter((t) => t > 1 && Math.log(t - 1) / Math.log(1 / 3) >= -2 - 1e-9);
    expect([ok[0], ok[ok.length - 1]]).toEqual([1.01, finals(E, 1, 'b')[1]]);
    const urn = [...'PPPPPKKKFF'];
    const draws = range(0, 9).flatMap((a) => range(a + 1, 9).map((b) => urn[a] + urn[b]));
    near(finals(E, 2, 'a'), [draws.filter((d) => d[0] === d[1]).length / draws.length]);
    const ev = (white: number) => draws.reduce((sum, d) => sum + (d === 'FF' ? white : d[0] === d[1] ? 400 : 0), 0) / draws.length;
    near(finals(E, 2, 'b'), [ev(2000)]);
    near(finals(E, 2, 'c'), [300 * (200 - ev(2000))]);
    expect(ev(finals(E, 2, 'd')[0])).toBeCloseTo(200);
    // a C pont két egyenes metszéspontjaként
    const cx = (400 * Math.tan(rad(50))) / (Math.tan(rad(70)) + Math.tan(rad(50)));
    const cy = cx * Math.tan(rad(70));
    const [ac, bc] = [Math.hypot(cx, cy), Math.hypot(400 - cx, cy)];
    near(finals(E, 3, 'a'), [ac, bc], 1);
    near(finals(E, 3, 'b'), [cy], 1);
    near(finals(E, 3, 'c'), [ac * Math.tan(rad(8))], 2);
    near(finals(E, 3, 'd'), [(Math.atan((ac * Math.tan(rad(8))) / bc) * 180) / Math.PI], 2);
    // a parabola pontjai egyenlő távol vannak a (0; 1) ponttól és az y = −1 egyenestől
    for (const t of range(-5, 5)) expect(Math.hypot(t, (t * t) / 4 - 1)).toBeCloseTo((t * t) / 4 + 1);
    const [qx, qy, pq] = finals(E, 4, 'c');
    expect(qy).toBe(qx ** 2 / 4);
    expect((qy - 1) / qx).toBeCloseTo(3 / 4);
    expect(pq).toBeCloseTo(Math.hypot(4 - qx, 4 - qy));
    expect((4 + qy) / 2 + 1).toBeCloseTo(pq / 2);
    const N = 7000;
    near(finals(E, 5, 'b'), [range(0, N - 1).reduce((sum, i) => {
      const t = -4 + (7 * (i + 0.5)) / N;
      return sum + (12 - t * t - t) * (7 / N);
    }, 0)]);
    near(finals(E, 5, 'c'), [Math.max(...range(1, 3460).map((i) => (2 * i) / 1000 * (12 - (i / 1000) ** 2)))]);
    for (const k of range(1, 30)) expect(range(1, k).reduce((sum, i) => sum + i * (i + 1), 0)).toBe((k * (k + 1) * (k + 2)) / 3);
    const prime = (p: number) => p > 1 && range(2, Math.floor(Math.sqrt(p))).every((d) => p % d !== 0);
    expect(range(1, 2000).filter((k) => prime(k * k - 10 * k + 21))).toEqual(finals(E, 6, 'b'));
    expect(range(81, 342).filter((k) => k.toString(7).length === 3 && k.toString(9) === [...k.toString(7)].reverse().join(''))).toEqual(finals(E, 6, 'c'));
    const paths = range(0, 511).map((m) => range(0, 8).map((i) => (m >> i) & 1)).filter((w) => w.reduce((a, b) => a + b) === 4);
    expect(paths).toHaveLength(finals(E, 7, 'a')[0]);
    const viaP = paths.filter((w) => w.slice(0, 4).reduce((a, b) => a + b) === 2).length;
    expect(viaP).toBe(finals(E, 7, 'b')[0]);
    near(finals(E, 7, 'c'), [1 - viaP / paths.length]);
    expect(Math.max(...range(1, 9).map((k) => 45 - k * (10 - k)))).toBe(36);
    expect(10 - range(1, 10).find((m) => (m * (m - 1)) / 2 >= 45 - 37)!).toBe(finals(E, 7, 'e')[0]);
    const M = finals(E, 8, 'd')[0];
    expect((M - 3) / M).toBeCloseTo(4 / 12);
    near(finals(E, 8, 'a'), [(144 * M - 16 * (M - 3)) / 3]);
    near(finals(E, 8, 'b'), [144 + 16 + 4 * 8 * Math.hypot(3, 4)]);
    near(finals(E, 8, 'c'), [(Math.atan(3 / Math.hypot(4, 4)) * 180) / Math.PI], 2);
    expect((4 / 3) * Math.PI * finals(E, 8, 'e')[0] ** 3).toBeCloseTo(208, 0);
    const roots = (p: number) => [p - Math.sqrt(6 - p), p + Math.sqrt(6 - p)];
    const sq = (p: number) => roots(p).reduce((sum, t) => sum + t * t, 0);
    for (const t of roots(1.7)) expect(t * t - 2 * 1.7 * t + 1.7 ** 2 + 1.7 - 6).toBeCloseTo(0);
    near(solveAll((p) => sq(p) - 36, -30, 5.99), finals(E, 9, 'b'));
    near(finals(E, 9, 'c'), [Math.min(...range(-3000, 599).map((i) => sq(i / 100)))]);
  });

  it('3. emelt szint', () => {
    const K = 'proba_3_emelt';
    near(solveAll((x) => 5 ** (x + 1) + 5 ** (1 - x) - 26, -5, 5), finals(K, 1, 'a'));
    const pairs = range(-5, 5).flatMap((x) => range(-5, 5).map((y) => [x, y])).filter(([x, y]) => x * x + y * y === 25 && x * y === 12);
    expect(pairs).toEqual([[-4, -3], [-3, -4], [3, 4], [4, 3]]);
    const five = range(1, 20).flatMap((a) => range(a, 20).flatMap((b) => range(b, 20).flatMap((c) => range(c, 20).map((d) => [a, b, c, d, 30 - a - b - c - d]))));
    const good = five.filter((v) => {
      const cnt = (x: number) => v.filter((y) => y === x).length;
      return v[4] >= v[3] && v[2] === 7 && v[4] - v[0] === 8 && v.every((x) => x === 9 || cnt(x) < cnt(9));
    });
    expect(good).toEqual([[1, 4, 7, 9, 9]]);
    const stat = (v: number[]) => {
      const m = v.reduce((a, b) => a + b, 0) / v.length;
      return [m, Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length)];
    };
    const data = [...Array(10).fill(9), ...Array(10).fill(15)] as number[];
    expect(stat(data)).toEqual([12, 3]);
    near(finals(K, 2, 'b'), [stat([...data, 12, 12])[1]]);
    near(finals(K, 2, 'c'), stat(data.map((x) => 1.5 * x + 4)));
    // a telek koordinátákkal: A(0;0), D(80;0)
    const B = [50 * Math.cos(rad(60)), 50 * Math.sin(rad(60))];
    const dist = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    expect(dist(B, [80, 0])).toBeCloseTo(70);
    const BC = (70 * Math.sin(rad(75))) / Math.sin(rad(60));
    const dir = Math.atan2(-B[1], 80 - B[0]) + rad(45);
    const C = [B[0] + BC * Math.cos(dir), B[1] + BC * Math.sin(dir)];
    near(finals(K, 3, 'b'), [BC, dist(C, [80, 0])], 2);
    near(finals(K, 3, 'c'), [(80 * C[1] + C[0] * B[1] - B[0] * C[1]) / 2], 0);
    near(finals(K, 3, 'd'), [dist(C, [0, 0])], 1);
    const [a1, d] = finals(K, 4, 'a');
    const sum = (i: number, j: number) => range(i, j).reduce((s, n) => s + a1 + (n - 1) * d, 0);
    expect([sum(1, 10), sum(11, 20)]).toEqual([160, 360]);
    expect([2 + 18, 6 + 54]).toEqual([20, 60]);
    expect(range(1, 30).find((n) => range(0, n - 1).reduce((s, i) => s + 2 * 3 ** i, 0) > 1e6)).toBe(finals(K, 4, 'b')[0]);
    const f = (x: number) => x ** 4 - 8 * x * x;
    near(solveAll((x) => f(x + 1e-3) - 2 * f(x) + f(x - 1e-3), -3, 3), finals(K, 5, 'b'));
    const N = 20000;
    const w = (2 * Math.sqrt(8)) / N;
    near(finals(K, 5, 'c'), [range(0, N - 1).reduce((s, i) => s - f(-Math.sqrt(8) + (i + 0.5) * w) * w, 0)], 2);
    const nums = range(10000, 54321).filter((x) => /^[0-5]{5}$/.test(String(x)) && new Set(String(x)).size === 5);
    expect(finals(K, 6, 'a')).toEqual([nums.filter((x) => x % 5 === 0).length]);
    expect(finals(K, 6, 'b')).toEqual([nums.filter((x) => x % 3 === 0).length]);
    expect(finals(K, 6, 'c')).toEqual([range(1, 1000).filter((x) => gcd(x, 30) === 1).length]);
    expect(finals(K, 6, 'd')).toEqual([range(0, 255).filter((m) => m.toString(2).replace(/0/g, '').length >= 3).length]);
    const argmin = (g: (x: number) => number, xs: number[]) => xs.reduce((b, x) => (g(x) < g(b) ? x : b));
    const x0 = argmin((x) => x * x + 128 / x, range(1, 1000).map((i) => i / 100));
    near(finals(K, 7, 'a'), [x0, 32 / x0 ** 2]);
    const F = (q: number) => 2 * Math.PI * q * q + 2000 / q;
    const r0 = argmin(F, range(1, 100000).map((i) => i / 10000));
    near(finals(K, 7, 'b'), [r0, F(r0)], 2);
    near([1000 / (r0 * r0 * Math.PI)], [2 * r0]);
    const pos = 0.02 * 0.95 + 0.98 * 0.1;
    near(finals(K, 8, 'a'), [pos]);
    near(finals(K, 8, 'b'), [(0.02 * 0.95) / pos]);
    near(finals(K, 8, 'c'), [range(0, 1023).map((m) => m.toString(2).replace(/0/g, '').length).filter((h) => h >= 2).reduce((s, h) => s + 0.1 ** h * 0.9 ** (10 - h), 0)]);
    expect(finals(K, 8, 'd')).toEqual([5]);
    near(finals(K, 8, 'e'), [(0.02 * 0.95 ** 2) / (0.02 * 0.95 ** 2 + 0.98 * 0.1 ** 2)]);
    // Erdős–Gallai-feltétel: a megadott fokszámsorozathoz nincs gráf
    const deg = [6, 6, 5, 4, 3, 2, 2];
    const graphic = range(1, 7).every((k) => deg.slice(0, k).reduce((s, x) => s + x, 0) <= k * (k - 1) + deg.slice(k).reduce((s, x) => s + Math.min(x, k), 0));
    expect(deg.reduce((s, x) => s + x, 0) % 2).toBe(0);
    expect(graphic).toBe(false);
    expect(finals(K, 9, 'd')).toEqual([(5 * 4) / 2 / 2]);
  });

  it('4. emelt szint', () => {
    const K = 'proba_4_emelt';
    near(solveAll((x) => Math.sin(2 * x) - Math.cos(x), -0.01, 2 * Math.PI + 0.01), [Math.PI / 6, Math.PI / 2, (5 * Math.PI) / 6, (3 * Math.PI) / 2]);
    near(solveAll((x) => Math.abs(2 * x - 5) - x - 2, -50, 50, 0.01), [1, 7]);
    const v = (item(K, 2, 'a').solutionFigure as unknown as { props: { values: Record<string, number> } }).props.values;
    const all = Object.values(v).reduce((s, x) => s + x, 0);
    expect([all, v.a + v.ab + v.ac + v.abc, v.b + v.ab + v.bc + v.abc, v.c + v.ac + v.bc + v.abc]).toEqual([90, 62, 35, 20]);
    expect([v.ab + v.abc, v.ac + v.abc, v.bc + v.abc, v.abc]).toEqual([18, 9, 7, 4]);
    expect(finals(K, 2, 'a')).toEqual([v.none]);
    const one = v.a + v.b + v.c;
    expect(finals(K, 2, 'b')).toEqual([one]);
    near(finals(K, 2, 'c'), [(one / 90) * ((one - 1) / 89)]);
    near(finals(K, 2, 'd'), [18 / 62]);
    const circle = (x: number, y: number) => x * x + y * y - 6 * x - 4 * y - 12;
    const [u, w, rr] = finals(K, 3, 'a');
    for (const a of [0, 1, 2, 3]) expect(circle(u + rr * Math.cos(a), w + rr * Math.sin(a))).toBeCloseTo(0);
    expect([circle(7, 5), circle(-1, 5), circle(6, -2), 4 * u + 3 * w + 5 * rr]).toEqual([0, 0, 0, 43]);
    near(finals(K, 3, 'd'), [((Math.atan2(5 + 2, -1 - 6) - Math.atan2(5 + 2, 7 - 6)) * 180) / Math.PI]);
    const save = (x: number) => range(1, 10).reduce((s) => (s + x) * 1.06, 0);
    near(finals(K, 4, 'a'), [save(200000)], 1);
    const [pay] = finals(K, 4, 'b');
    expect([save(pay) >= 5e6, save(pay - 1000) >= 5e6]).toEqual([true, false]);
    near(finals(K, 4, 'c'), [100 * Math.exp((-30 / 8) * Math.log(2))]);
    near(solveAll((t) => 0.5 ** (t / 8) - 0.01, 0, 100, 0.01), finals(K, 4, 'd'));
    const f = (x: number) => x * x - 4 * x + 3;
    for (const x of [-3, 0, 2, 5]) expect(Math.hypot(x - 2, f(x) + 0.75)).toBeCloseTo(f(x) + 1.25);
    expect(f(4)).toBe(4 * 4 - 13);
    expect((f(4 + 1e-5) - f(4 - 1e-5)) / 2e-5).toBeCloseTo(4);
    near(finals(K, 5, 'c'), [range(0, 9999).reduce((s, i) => s + (f((i + 0.5) / 2500) - (4 * (i + 0.5)) / 2500 + 13) / 2500, 0)]);
    const [px, py] = finals(K, 5, 'd');
    expect(f(px)).toBe(py);
    expect((f(px + 1e-5) - f(px - 1e-5)) / 2e-5).toBeCloseTo(-2);
    // a négy szám: a harmadik a c, a többi a két összegből és a számtani sorozatból
    const four = solveAll((c) => (24 - c) ** 2 - c * (56 - 3 * c), -100, 100, 0.01).map((c) => [56 - 3 * c, 24 - c, c, 3 * c - 24]);
    expect(four).toHaveLength(2);
    near(four[0], [32, 16, 8, 0]);
    near(four[1], [2, 6, 18, 30]);
    const big = 1e6;
    near([(2 * big ** 2 + 3 * big) / (5 * big ** 2 - 1), (3 ** 41 + 2 ** 40) / (3 ** 40 + 5)], finals(K, 6, 'b'));
    near([range(1, 60).reduce((c) => c / 2 + 3, 10)], finals(K, 6, 'c'));
    const prizes = [10000, ...Array(4).fill(2500), ...Array(15).fill(1000), ...Array(80).fill(0)] as number[];
    expect(finals(K, 7, 'a')).toEqual([prizes.reduce((s, x) => s + x, 0) / 100]);
    const two = range(0, 99).flatMap((a) => range(a + 1, 99).map((b) => prizes[a] + prizes[b] > 0));
    near(finals(K, 7, 'b'), [two.filter(Boolean).length / two.length]);
    const packs = [...item(K, 7, 'c').prompt!.matchAll(/\$(\d+)\$ csomag \$(\d+)\$ g/g)].flatMap((m) => Array(+m[1]).fill(+m[2]) as number[]);
    expect(packs).toHaveLength(20);
    const mean = packs.reduce((s, x) => s + x, 0) / 20;
    near(finals(K, 7, 'c'), [mean, Math.sqrt(packs.reduce((s, x) => s + (x - mean) ** 2, 0) / 20)]);
    near(finals(K, 7, 'd'), [0.97 ** 40 + 40 * 0.03 * 0.97 ** 39]);
    expect(range(1, 200).find((n) => 1 - 0.97 ** n >= 0.9)).toBe(finals(K, 7, 'e')[0]);
    // hasáb koordinátákkal: A(0;0;0), B(6;0;0), D(0;6;0), E(0;0;8)
    type V = [number, number, number];
    const dot = (p: V, q: V) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const len = (p: V) => Math.sqrt(dot(p, p));
    const deg = (p: V, q: V) => (Math.acos(Math.abs(dot(p, q)) / len(p) / len(q)) * 180) / Math.PI;
    const n: V = [1 / 6, 1 / 6, 1 / 8]; // a BDE sík: x/6 + y/6 + z/8 = 1
    near(finals(K, 8, 'a'), [len([6, 6, 8]), 90 - deg([6, 6, 8], [0, 0, 1])]);
    near(finals(K, 8, 'b'), [deg(n, [0, 0, 1])]);
    near(finals(K, 8, 'c'), [1 / len(n)]);
    near(finals(K, 8, 'd'), [deg([0, 6, 8], [-6, 0, 8])]);
    for (const k of range(1, 50)) expect(Math.sqrt(k * (k + 1) * (k + 2) * (k + 3) + 1)).toBe(k * k + 3 * k + 1);
    expect(range(1, 1000).filter((k) => (k + 14) % (k + 2) === 0)).toEqual([1, 2, 4, 10]);
    const sols = range(-60, 60).flatMap((x) => range(-60, 60).map((y) => [x, y])).filter(([x, y]) => x * y - 3 * x - 2 * y === 1);
    expect(sols).toEqual([[-5, 2], [1, -4], [3, 10], [9, 4]]);
  });

  it('5. emelt szint', () => {
    const K = 'proba_5_emelt';
    near(solveAll((x) => Math.log(x) ** 2 / Math.log(3) ** 2 - Math.log(x * x) / Math.log(3) - 3, 0.01, 50), [1 / 3, 27]);
    const [x1, y1] = finals(K, 1, 'b');
    expect([2 ** x1 + 3 ** y1, 2 ** (x1 + 1) - 3 ** y1]).toEqual([17, 7]);
    expect(range(-100, 100).filter((x) => x !== 2 && (x + 3) / (x - 2) >= 2)).toEqual(range(3, 7));
    // 12 tag: 0–6 lány, 7–11 fiú
    const fours = range(0, 4095).filter((m) => m.toString(2).replace(/0/g, '').length === 4).map((m) => (m >> 7).toString(2).replace(/0/g, '').length);
    expect(finals(K, 2, 'a')).toEqual([fours.filter((b) => b === 2).length]);
    expect(finals(K, 2, 'b')).toEqual([fours.filter((b) => b > 0).length]);
    const triples = range(0, 6).flatMap((a) => range(0, 11).flatMap((b) => range(0, 11).filter((c) => a !== b && a !== c && b !== c)));
    expect(finals(K, 2, 'c')).toEqual([triples.length]);
    // a legkisebb sorszámú szabad taghoz mindig három társ kerül
    const groups = (n: number): number => (n === 0 ? 1 : (((n - 1) * (n - 2) * (n - 3)) / 6) * groups(n - 4));
    expect(finals(K, 2, 'd')).toEqual([groups(12)]);
    const hex = range(0, 5).map((i) => [6 * Math.cos(rad(60 * i)), 6 * Math.sin(rad(60 * i))]);
    const T = hex.reduce((s, p, i) => s + (p[0] * hex[(i + 1) % 6][1] - hex[(i + 1) % 6][0] * p[1]) / 2, 0);
    near(finals(K, 3, 'a'), [T * 20], 2);
    near(finals(K, 3, 'b'), [100 * (1 - T / (36 * Math.PI))]);
    near(finals(K, 3, 'c'), [6 * 6 * 20 + 2 * (T - 4 * Math.PI) + 4 * Math.PI * 20], 2);
    const f = (x: number) => (2 * x + 1) / (x - 3);
    for (const x of [-7, 0, 5, 11]) expect((3 * f(x) + 1) / (f(x) - 2)).toBeCloseTo(x);
    expect(range(-20, 20).filter((x) => x !== 3 && f(x) >= 1)).toEqual([...range(-20, -4), ...range(4, 20)]);
    for (const p of range(-300, 900).map((i) => i / 100 + 0.005)) {
      const D = (p + 2) ** 2 - 4 * (2 * p + 1);
      const two = D > 0 && (p + 2 - Math.sqrt(D)) / 2 > 0;
      expect(two).toBe((p > -0.5 && p < 0) || p > 4);
    }
    const cost = (x: number) => x ** 3 - 12 * x * x + 60 * x + 50;
    const gain = (x: number) => (100 * x * 100 * (108 - 3 * x)) / 1e4 - cost(x);
    for (const x of [1, 5, 17]) expect(gain(x)).toBeCloseTo(-(x ** 3) + 9 * x * x + 48 * x - 50);
    const best = range(1, 2000).map((i) => i / 100).reduce((b, x) => (gain(x) > gain(b) ? x : b));
    near(finals(K, 5, 'b'), [100 * best, 1e4 * gain(best), 100 * (108 - 3 * best)]);
    expect(range(1, 2000).every((i) => cost(i / 100) > cost((i - 1) / 100))).toBe(true);
    expect(finals(K, 5, 'd')).toEqual([100 * Math.max(...range(1, 20).filter((x) => gain(x) >= 0))]);
    // merőleges súlyvonalak: a c oldalt a két súlyvonal skaláris szorzatának zérushelye adja
    const tri = (c: number) => {
      const X = (16 + c * c - 49) / (2 * c); // A(0;0), B(c;0), C(X;Y), AC = 4, BC = 7
      return [X, Math.sqrt(Math.max(0, 16 - X * X))];
    };
    const cs = solveAll((c) => ((tri(c)[0] + c) / 2) * (tri(c)[0] / 2 - c) + tri(c)[1] ** 2 / 4, 3.01, 10.99);
    near([cs[0], (cs[0] * tri(cs[0])[1]) / 2], finals(K, 6, 'b'));
    expect(cs).toHaveLength(1);
    const bits = (n: number) => range(0, 2 ** n - 1).map((m) => m.toString(2).replace(/0/g, '').length);
    near(finals(K, 7, 'c'), [bits(10).filter((h) => h === 3).length / 1024]);
    const edges = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    const connected = range(0, 63).filter((m) => {
      const comp = [0, 1, 2, 3];
      edges.forEach(([a, b], i) => {
        if ((m >> i) & 1) comp.forEach((c, j) => { if (c === comp[b] && j !== b) comp[j] = comp[a]; });
        if ((m >> i) & 1) comp[b] = comp[a];
      });
      return new Set(comp).size === 1;
    });
    near(finals(K, 7, 'd'), [connected.length / 64]);
    near(finals(K, 7, 'e'), [9 / ((10 * 9) / 2)]);
    const grid = range(0, 599).map((i) => (i + 0.5) / 600);
    const share = (ok: (a: number, b: number) => boolean) => grid.reduce((s, a) => s + grid.filter((b) => ok(a, b)).length, 0) / 360000;
    near(finals(K, 8, 'a'), [share((a, b) => Math.abs(a - b) <= 0.25)], 2);
    near(finals(K, 8, 'b'), [share((a, b) => 4 * b < (2 * a) ** 2)], 2);
    near(finals(K, 8, 'c'), [share((a, b) => Math.hypot(2 * a, 4 * b) <= 2)], 2);
    near(finals(K, 8, 'd'), [1 - (1 - 25 / 400) ** 5]);
    expect(4 / 11).toBeCloseTo(0.36363636, 7);
    near(finals(K, 9, 'b'), [range(1, 200).reduce((s, n) => s + 2 * 2 * 0.75 ** n, 2)]);
    near([range(0, 300).reduce((s, n) => s + (finals(K, 9, 'c')[0] - 2) ** n, 0)], [4]);
    for (const n of range(1, 12)) expect((3 ** (2 * n + 1) + 2 ** (n + 2)) % 7).toBe(0);
  });
});
