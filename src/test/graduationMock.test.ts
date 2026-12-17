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
});
