import type { ExamType } from '../types';
import type { OhQuickItem } from '../../shared/prep/QuickTest';
import { createTaskMap, type RawTask } from '../../shared/prep/taskMap';
import { ohCode, pdfUrl, type OhExam } from '../archive/ohExams';
// Generálja: scratch/felv-map/build-map.mjs (az OH-feladatsorok altémák szerinti besorolása, ágensek + check.mjs).
import DATA from './ohTaskMap.json';

const D = DATA as unknown as { exams: Record<string, RawTask[]>; quick: OhQuickItem[] };
export const OH_QUICK = D.quick;

/** „M8_2025_1” → kód és feladatsor. */
export const parseOhKey = (key: string): { code: string; exam: OhExam } => {
  const [code, year, round] = key.split('_');
  return { code, exam: { year: Number(year), round: Number(round) as OhExam['round'] } };
};

/** Feladattérkép: a 2020–2026-os központi írásbelik (rész)feladatai altémák szerint. */
export const { mappedExams, tasksForSubtopic, subtopicExamMatrix, taskInfo } = createTaskMap<ExamType>(D.exams, {
  hasLevel: (key, level) => key.startsWith(`${ohCode(level)}_`),
  compare: (a, b) => {
    const ea = parseOhKey(a).exam;
    const eb = parseOhKey(b).exam;
    return eb.year - ea.year || ea.round - eb.round;
  },
});

/** „2025.”, „2025. pótló”, „2021. 2. pótló” */
export const ohShortTitle = (key: string) => {
  const { year, round } = parseOhKey(key).exam;
  return `${year}.${round === 1 ? '' : round === 2 ? ' pótló' : ' 2. pótló'}`;
};

/** „2025. évi felvételi”, „2025. évi felvételi (pótló)” */
export const ohLongTitle = (key: string) => {
  const { year, round } = parseOhKey(key).exam;
  return `${year}. évi felvételi${round === 1 ? '' : round === 2 ? ' (pótló)' : ' (2. pótló)'}`;
};

export const ohPdf = (key: string, type: 'fl' | 'ut') => {
  const { code, exam } = parseOhKey(key);
  return pdfUrl(code, exam, type).url;
};
