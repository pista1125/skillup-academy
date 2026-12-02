import { describe, expect, it } from 'vitest';
import { computeAdmissionXp, completedLevels, parseQuizKey, quizKey, xpGain, type QuizRecord } from '@/components/math/admission/progress/admissionProgress';

const rec = (best: number, bestCorrect: number): QuizRecord => ({
  best,
  bestCorrect,
  total: 10,
  last: best,
  attempts: 1,
  firstAt: '2026-01-01',
  lastAt: '2026-01-01',
  missed: [],
});

describe('felvételi eredmények – XP', () => {
  it('kulcs oda-vissza', () => {
    const k = quizKey('a-comb-elemi', '9-osztaly', 2);
    expect(parseQuizKey(k)).toEqual({ subtopicId: 'a-comb-elemi', examType: '9-osztaly', level: 2 });
  });
  it('XP a legjobb eredményekből; 80% felett bónusz; próbaírás legjobbja ×2', () => {
    const q = { a: rec(70, 7), b: rec(90, 9) };
    expect(computeAdmissionXp(q)).toBe(70 + 90 + 20);
    const attempts = [
      { id: '1', examKey: 'M8_2025_1', total: 30 },
      { id: '2', examKey: 'M8_2025_1', total: 35 },
      { id: '3', examKey: 'PF_m8-01', total: 20 },
    ] as never[];
    expect(computeAdmissionXp(q, attempts)).toBe(180 + 70 + 40);
    expect(completedLevels(q)).toBe(1);
  });
  it('ismétlés nem ad XP-t, csak a javulás', () => {
    expect(xpGain(undefined, 6, 10)).toBe(60);
    expect(xpGain(rec(60, 6), 6, 10)).toBe(0);
    expect(xpGain(rec(60, 6), 5, 10)).toBe(0);
    expect(xpGain(rec(60, 6), 8, 10)).toBe(20 + 20); // +2 helyes és először 80%
    expect(xpGain(rec(80, 8), 9, 10)).toBe(10);
  });
});
