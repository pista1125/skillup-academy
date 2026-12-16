import { beforeEach, describe, expect, it } from 'vitest';
import { admissionErrorLog } from '@/components/math/admission/errorLog/errorLog';
import { admissionErrorSeeds } from '@/components/math/admission/errorLog/seeds';
import { topicsForLevel } from '@/components/math/admission/examFormat';
import { mockExamsFor } from '@/components/math/admission/mock/registry';
import { mockKey, taskMax } from '@/components/math/admission/mock/types';
import { quizKey } from '@/components/math/admission/progress/admissionProgress';
import { admissionQuickConfig as config } from '@/components/math/admission/quick/quickConfig';
import { ALL_EXAM_TYPES } from '@/components/math/admission/types';
import { gradErrorLog } from '@/components/math/graduation/errorLog/errorLog';
import { huNum } from '@/components/math/shared/prep/QuickTest';

beforeEach(() => localStorage.clear());

describe.each(ALL_EXAM_TYPES)('%s', (level) => {
  const questions = topicsForLevel(level).flatMap(({ subs }) =>
    subs.flatMap((s) => {
      const set = s.practiceQuiz?.[level];
      return set ? [...set.easy, ...set.medium, ...set.hard].map((q) => ({ id: `quiz:${s.id}:${q.id}`, q })) : [];
    }),
  );

  it('minden látható altémának van kvíze a villámteszthez', () => {
    const missing = topicsForLevel(level).flatMap(({ subs }) => subs.filter((s) => !s.practiceQuiz?.[level]).map((s) => s.id));
    expect(missing).toEqual([]);
  });

  it('minden kvízkérdés azonosítója egyedi, és visszakereshető', () => {
    expect(new Set(questions.map((x) => x.id)).size).toBe(questions.length);
    for (const { id, q } of questions) {
      const it = config.resolve(id, level);
      expect(it?.kind === 'mc' && it.q === q, id).toBe(true);
    }
  });

  it('a próbafelvételi legutóbbi megírásának pontvesztéses feladatai kerülnek a naplóba', () => {
    const exam = mockExamsFor(level)[0];
    const max = exam.tasks.map(taskMax);
    const attempt = (finishedAt: string, lostAt: number) => ({
      id: finishedAt,
      examKey: mockKey(exam),
      taskPoints: max.map((m, i) => (i === lostAt ? m - 1 : m)),
      taskMax: max,
      total: 49,
      startedAt: null,
      finishedAt,
      durationSec: null,
      overtime: false,
    });
    const seeds = admissionErrorSeeds({}, [attempt('2026-12-02', 4), attempt('2026-12-01', 2)], level);
    expect(seeds).toEqual([{ id: `task:${mockKey(exam)}#5`, subtopic: exam.tasks[4].subtopic, at: '2026-12-02' }]);
  });
});

it('a kvízhibák a saját szintjükön kerülnek be, a megszűnt kérdések kimaradnak', () => {
  const sub = topicsForLevel('9-osztaly')[0].subs[0];
  const q = sub.practiceQuiz!['9-osztaly']!.hard[0].id;
  const rec = { best: 80, bestCorrect: 8, total: 10, last: 80, attempts: 1, firstAt: 'x', lastAt: 'x', missed: [q, 'nincs-ilyen'] };
  const quizzes = { [quizKey(sub.id, '9-osztaly', 3)]: rec, 'a-num-tobbszoros__9-osztaly__L1': rec };
  expect(admissionErrorSeeds(quizzes, [], '9-osztaly')).toEqual([{ id: `quiz:${sub.id}:${q}`, subtopic: sub.id, at: 'x' }]);
  expect(admissionErrorSeeds(quizzes, [], '6-osztaly')).toEqual([]);
});

it('a felvételi és az érettségi hibanaplója külön tárban van', () => {
  admissionErrorLog.logAnswers('9-osztaly', [{ id: 'quiz:a:1', subtopic: 'a', correct: false }]);
  expect(Object.keys(admissionErrorLog.readErrorLog())).toEqual(['9-osztaly|quiz:a:1']);
  expect(gradErrorLog.readErrorLog()).toEqual({});
});

it('a nagy számok ezres tagolást kapnak', () => {
  expect(huNum('1234567')).toBe('1\u00a0234\u00a0567');
  expect(huNum('-12345.5')).toBe('-12\u00a0345,5');
  expect(huNum('1234')).toBe('1234');
});
