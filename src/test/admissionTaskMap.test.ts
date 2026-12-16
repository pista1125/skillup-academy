import { describe, expect, it } from 'vitest';
import { admissionErrorSeeds } from '@/components/math/admission/errorLog/seeds';
import { OH_EXAMS, examKey, ohCode, taskMaxima } from '@/components/math/admission/archive/ohExams';
import { admissionQuickConfig } from '@/components/math/admission/quick/quickConfig';
import { subtopicInfo } from '@/components/math/admission/subtopicIndex';
import data from '@/components/math/admission/taskMap/ohTaskMap.json';
import { mappedExams, ohShortTitle, parseOhKey, taskInfo } from '@/components/math/admission/taskMap/ohTaskMap';
import { ALL_EXAM_TYPES, isForLevel, type ExamType } from '@/components/math/admission/types';
import { isCorrect, parseNumber } from '@/components/math/shared/prep/QuickTest';

type Raw = { exams: Record<string, { n: number; p: { pt: number; st: string[] }[] }[]> };
const EXAMS = (data as unknown as Raw).exams;
const visible = (id: string, level: ExamType) => {
  const s = subtopicInfo(id)?.sub;
  return !!s && isForLevel(s.levels, level);
};

describe.each(ALL_EXAM_TYPES)('%s feladattérkép', (level) => {
  it('az archívum minden feladatsora fel van térképezve, a legújabbal kezdve', () => {
    expect(mappedExams(level)).toEqual(OH_EXAMS.map((e) => examKey(ohCode(level), e)));
  });

  it('a részpontok összege egyezik az útmutatóval, és minden altéma látható a szinten', () => {
    for (const key of mappedExams(level)) {
      const { code, exam } = parseOhKey(key);
      expect(EXAMS[key].map((t) => t.p.reduce((s, p) => s + p.pt, 0)), key).toEqual(taskMaxima(code, exam));
      for (const t of EXAMS[key]) for (const p of t.p) for (const s of p.st) expect(visible(s, level), `${key} ${t.n}: ${s}`).toBe(true);
    }
  });

  it('a villámteszt OH-kérdései a saját válaszukkal helyesek, és visszakereshetők', () => {
    const oh = admissionQuickConfig.sources(level).find((s) => s.id === 'oh')!.items;
    expect(oh.length).toBeGreaterThanOrEqual(20);
    expect(new Set(oh.map((q) => q.id)).size).toBe(oh.length);
    for (const q of oh) {
      if (q.kind !== 'oh') throw new Error(q.id);
      expect(visible(q.subtopic, level), q.id).toBe(true);
      expect(isCorrect(q, q.item.kind === 'number' ? q.item.answer.replace('.', ',') : q.item.answer), q.id).toBe(true);
      expect(admissionQuickConfig.resolve(q.id, level)?.id).toBe(q.id);
    }
  });
});

it('az OH-próbaírás pontvesztéses feladata a hibanaplóba kerül', () => {
  const max = taskMaxima('M8', parseOhKey('M8_2025_1').exam)!;
  const attempt = {
    id: 'a',
    examKey: 'M8_2025_1',
    taskPoints: max.map((m, i) => (i === 1 ? 0 : m)),
    taskMax: max,
    total: 46,
    startedAt: null,
    finishedAt: '2026-12-16',
    durationSec: null,
    overtime: false,
  };
  expect(admissionErrorSeeds({}, [attempt], '9-osztaly')).toEqual([
    { id: 'task:M8_2025_1#2', subtopic: taskInfo('M8_2025_1', 2)!.subtopic, at: '2026-12-16' },
  ]);
  expect(admissionErrorSeeds({}, [attempt], '6-osztaly')).toEqual([]);
});

it('feladatsor-címek és vegyes számos válaszok', () => {
  expect(['M8_2025_1', 'M8_2025_2', 'M4_2021_3'].map(ohShortTitle)).toEqual(['2025.', '2025. pótló', '2021. 2. pótló']);
  expect(parseNumber('2 1/2')).toBe(2.5);
  expect(parseNumber('−1 3/4')).toBe(-1.75);
  expect(parseNumber('−3')).toBe(-3);
  expect(parseNumber('1 200')).toBe(1200);
});
