import { beforeEach, expect, it } from 'vitest';
import { logAnswers, readErrorLog, removeEntry, seedEntries } from '@/components/math/graduation/errorLog/errorLog';

beforeEach(() => localStorage.clear());
const entry = (id: string) => readErrorLog()[`kozep|${id}`];

it('a hibás kérdés bekerül, két egymás utáni jó válasz után kijavítottnak számít', () => {
  logAnswers('kozep', [{ id: 'quiz:a:1', subtopic: 'a', correct: false }, { id: 'quiz:a:2', subtopic: 'a', correct: true }]);
  expect(entry('quiz:a:1').wrongCount).toBe(1);
  expect(entry('quiz:a:2')).toBeUndefined(); // jó válasz önmagában nem kerül be
  logAnswers('kozep', [{ id: 'quiz:a:1', subtopic: 'a', correct: true }]);
  expect(entry('quiz:a:1').resolvedAt).toBeUndefined();
  logAnswers('kozep', [{ id: 'quiz:a:1', subtopic: 'a', correct: false }]); // újra hiba: a sorozat nullázódik
  expect(entry('quiz:a:1')).toMatchObject({ streak: 0, wrongCount: 2 });
  logAnswers('kozep', [{ id: 'quiz:a:1', subtopic: 'a', correct: true }]);
  logAnswers('kozep', [{ id: 'quiz:a:1', subtopic: 'a', correct: true }]);
  expect(entry('quiz:a:1').resolvedAt).toBeTruthy();
});

it('a törölt bejegyzést a visszatöltés nem hozza vissza, de egy újabb hiba igen', () => {
  logAnswers('kozep', [{ id: 'oh:x#1', subtopic: 'b', correct: false }]);
  removeEntry('kozep', 'oh:x#1');
  seedEntries('kozep', [{ id: 'oh:x#1', subtopic: 'b', at: '2026-01-01' }]);
  expect(entry('oh:x#1').dismissed).toBe(true);
  logAnswers('kozep', [{ id: 'oh:x#1', subtopic: 'b', correct: false }]);
  expect(entry('oh:x#1').dismissed).toBeUndefined();
});

it('felhős összefésülés: bejegyzésenként a később módosított nyer', async () => {
  const { mergeErrorLogs } = await import('@/components/math/graduation/errorLog/errorLog');
  const base = { id: 'q', level: 'kozep' as const, subtopic: 's', addedAt: '1', lastWrongAt: '1', wrongCount: 1, streak: 0 };
  const a = { 'kozep|q': { ...base, updatedAt: '2026-01-01' }, 'kozep|x': { ...base, id: 'x' } };
  const b = { 'kozep|q': { ...base, streak: 1, updatedAt: '2026-02-01' } };
  const m = mergeErrorLogs(a, b);
  expect(m['kozep|q'].streak).toBe(1);
  expect(m['kozep|x']).toBeTruthy();
  expect(mergeErrorLogs(b, a)['kozep|q'].streak).toBe(1);
});
