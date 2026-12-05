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

import { currentPeriod, effectiveDue, periodAt, windowOf } from '@/components/assignments/assignmentService';

describe('feladatkiosztás – ismétlődés', () => {
  const day = 24 * 3600 * 1000;
  const created = new Date(2026, 11, 1, 10, 0).toISOString(); // dec. 1. 10:00
  const a = { createdAt: created, recurrence: { everyDays: 7 as const, occurrences: 3 } };
  const start = new Date(2026, 11, 1).getTime();
  it('időszakok a kiosztás napjától, a végén lezárul', () => {
    expect(currentPeriod(a, start + 2 * day)?.index).toBe(0);
    expect(currentPeriod(a, start + 8 * day)?.index).toBe(1);
    const last = currentPeriod(a, start + 30 * day)!;
    expect(last.index).toBe(2);
    expect(last.ended).toBe(true);
    expect(periodAt(a, 1)!.from).toBe(new Date(start + 7 * day).toISOString());
  });
  it('időablakban csak az ott elért eredmény számít', () => {
    const item = { kind: 'mock' as const, examType: '9-osztaly' as const, examKey: 'PF_m8-01', title: 'x', minPoints: 30 };
    const w = { from: new Date(start + 7 * day).toISOString(), to: new Date(start + 14 * day).toISOString() };
    const r = { ...empty, attempts: [{ examKey: 'PF_m8-01', total: 40, finishedAt: new Date(start + 2 * day).toISOString() }] as never[] };
    expect(itemStatus(item, r, w).state).toBe('todo');
    expect(itemStatus(item, r).state).toBe('done');
    const lesson = { kind: 'lesson' as const, lessonKey: 'k', path: '/', title: 'l', minPct: 80 };
    const r2 = { ...empty, quizProgress: [{ lessonKey: 'k', bestScore: 100, history: [{ date: new Date(start + 1 * day).toISOString(), score: 100 }, { date: new Date(start + 8 * day).toISOString(), score: 60 }] }] as never[] };
    expect(itemStatus(lesson, r2, w)).toEqual({ state: 'below', result: '60%' });
  });
  it('nem ismétlődőnél nincs ablak, a határidő a megadott', () => {
    expect(windowOf({ createdAt: created, items: [] } as never)).toBeNull();
    expect(effectiveDue({ createdAt: created, dueAt: '2026-12-10T22:59:59.000Z' } as never)).toBe('2026-12-10T22:59:59.000Z');
  });
});

import { graduationQuizOptions, itemUnavailable } from '@/components/assignments/catalog';
import { itemLink } from '@/components/assignments/assignmentService';
import { gradQuizKey } from '@/components/math/graduation/progress/graduationProgress';

describe('feladatkiosztás – érettségi kvíz', () => {
  const g = { kind: 'graduation-quiz' as const, gradLevel: 'kozep' as const, subtopicId: 'e-szamtani-sorozat', level: 2 as const, title: '9.2', minPct: 80 };
  it('a graduation_progress legjobb eredménye számít, szintenként külön', () => {
    expect(itemStatus(g, empty).state).toBe('todo');
    const below = { ...empty, graduation: { [gradQuizKey('e-szamtani-sorozat', 'kozep', 2)]: { best: 70 } as never } };
    expect(itemStatus(g, below)).toEqual({ state: 'below', result: '70%' });
    const otherLevel = { ...empty, graduation: { [gradQuizKey('e-szamtani-sorozat', 'emelt', 2)]: { best: 100 } as never } };
    expect(itemStatus(g, otherLevel).state).toBe('todo');
    const done = { ...empty, graduation: { [gradQuizKey('e-szamtani-sorozat', 'kozep', 2)]: { best: 90 } as never } };
    expect(itemStatus(g, done).state).toBe('done');
  });
  it('katalógus, link, elérhetőség', () => {
    expect(graduationQuizOptions('kozep').map((o) => o.subtopicId)).toContain('e-szamtani-sorozat');
    expect(graduationQuizOptions('emelt').find((o) => o.subtopicId === 'e-szamtani-sorozat')?.number).toBe('9.2');
    expect(itemLink(g)).toBe('/erettsegi?ful=quiz&szint=kozep&altema=e-szamtani-sorozat');
    expect(itemUnavailable(g)).toBe(false);
    expect(itemUnavailable({ ...g, subtopicId: 'nincs-ilyen' })).toBe(true);
  });
});
