import { describe, expect, it } from 'vitest';
import { assignmentStatus, itemStatus, type Assignment, type StudentResults } from '@/components/assignments/assignmentService';
import { lessonOptions, mockOptions, ohOptions } from '@/components/assignments/catalog';
import { quizKey } from '@/components/math/admission/progress/admissionProgress';

const empty: StudentResults = { quizProgress: [], admission: {}, attempts: [] };

describe('feladatkiosztás – teljesítés', () => {
  const lesson = { kind: 'lesson' as const, lessonKey: '5-osztaly/g5-integers/sec-1', path: '/5-osztaly/g5-integers?szekcio=sec-1', title: 'Negatív számok', minPct: 80 };
  it('évfolyamos lecke: a lessonKey-es eredmények legjobbja számít', () => {
    expect(itemStatus(lesson, empty).state).toBe('todo');
    const r = { ...empty, quizProgress: [{ lessonKey: lesson.lessonKey, bestScore: 70 }, { lessonKey: 'más', bestScore: 100 }] as never[] };
    expect(itemStatus(lesson, r)).toEqual({ state: 'below', result: '70%' });
    const r2 = { ...empty, quizProgress: [{ lessonKey: lesson.lessonKey, bestScore: 90 }] as never[] };
    expect(itemStatus(lesson, r2).state).toBe('done');
  });
  it('felvételi kvíz, próbafelvételi, cél nélkül elég elvégezni', () => {
    const q = { kind: 'admission-quiz' as const, examType: '9-osztaly' as const, subtopicId: 'a-comb-elemi', level: 2 as const, title: 'x' };
    const r = { ...empty, admission: { [quizKey('a-comb-elemi', '9-osztaly', 2)]: { best: 40 } as never } };
    expect(itemStatus(q, r).state).toBe('done');
    const m = { kind: 'mock' as const, examType: '9-osztaly' as const, examKey: 'PF_m8-01', title: 'y', minPoints: 30 };
    const r2 = { ...empty, attempts: [{ examKey: 'PF_m8-01', total: 25 }, { examKey: 'PF_m8-01', total: 33 }] as never[] };
    expect(itemStatus(m, r2)).toEqual({ state: 'done', result: '33/50' });
  });
  it('kiosztás állapota: minden elem kell', () => {
    const a = { items: [lesson, { kind: 'oh', examType: '9-osztaly', examKey: 'M8_2025_1', title: 'z' }] } as unknown as Assignment;
    const r = { ...empty, quizProgress: [{ lessonKey: lesson.lessonKey, bestScore: 95 }] as never[] };
    expect(assignmentStatus(a, r)).toEqual({ done: 1, total: 2, state: 'progress' });
  });
});

describe('feladatkiosztás – katalógus', () => {
  it('a leckék kulcsa „<évfolyam-slug>/<témakör>/<alszekció>” alakú', () => {
    const ls = lessonOptions();
    expect(ls.length).toBeGreaterThan(100);
    for (const l of ls) expect(l.item.lessonKey).toMatch(/^\d{1,2}-osztaly\/[^/]+\/[^/]+$/);
    expect(new Set(ls.map((l) => l.item.lessonKey)).size).toBe(ls.length);
  });
  it('felvételi feladatsorok', () => {
    expect(mockOptions('9-osztaly')).toHaveLength(3);
    expect(ohOptions('6-osztaly').length).toBeGreaterThan(10);
  });
});
