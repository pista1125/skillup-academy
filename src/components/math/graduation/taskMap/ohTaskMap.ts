import type { GradLevel } from '../types';
import type { OhQuickItem } from '../../shared/prep/QuickTest';
import { createTaskMap, type RawTask } from '../../shared/prep/taskMap';
import { examTitle, type GradExam, type Session } from '../archive/ohExams';
// Generálja: scratch/erettsegi/map/build-map.mjs (az OH-feladatsorok altémák szerinti besorolása, ágensek + check.mjs).
import DATA from './ohTaskMap.json';

export type { OhQuickItem };
export { taskRef } from '../../shared/prep/taskMap';

const D = DATA as unknown as { exams: Record<string, RawTask[]>; quick: OhQuickItem[] };
export const OH_QUICK = D.quick;

export const parseExamKey = (key: string): GradExam => {
  const [y, s, l] = key.split('_');
  return { year: Number(y), session: s as Session, level: l as GradLevel };
};

/** Feladattérkép: a 2020–2026-os OH-érettségik (rész)feladatai altémák szerint. */
export const { mappedExams, tasksForSubtopic, subtopicExamMatrix, taskInfo } = createTaskMap<GradLevel>(D.exams, {
  hasLevel: (key, level) => key.endsWith(`_${level}`),
  compare: (a, b) => {
    const ea = parseExamKey(a);
    const eb = parseExamKey(b);
    return eb.year - ea.year || (eb.session === 'okt' ? 1 : 0) - (ea.session === 'okt' ? 1 : 0);
  },
});

/** „2024. május” rövid vizsganév. */
export const examShortTitle = (key: string) => examTitle(parseExamKey(key)).replace(/ – .*$/, '');
