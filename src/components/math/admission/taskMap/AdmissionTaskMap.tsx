import { useMemo } from 'react';
import { TaskMapView } from '../../shared/prep/TaskMapView';
import { topicsForLevel } from '../examFormat';
import { subtopicInfo } from '../subtopicIndex';
import { EXAM_TYPE_LABEL, type ExamType } from '../types';
import { mappedExams, parseOhKey, subtopicExamMatrix } from './ohTaskMap';

const colLabel = (key: string) => {
  const { year, round } = parseOhKey(key).exam;
  return { top: `'${String(year).slice(2)}`, bottom: round === 1 ? 'fő' : round === 2 ? 'pót' : 'pót2' };
};

/** Feladattérkép: melyik altémából hány pontot kérdeztek az egyes központi írásbeliken. */
export function AdmissionTaskMap({ level, onOpenSubtopic }: { level: ExamType; onOpenSubtopic: (subtopicId: string) => void }) {
  const exams = useMemo(() => mappedExams(level), [level]);
  const matrix = useMemo(() => subtopicExamMatrix(level), [level]);
  const groups = useMemo(
    () =>
      topicsForLevel(level).map(({ topic, subs }) => ({
        id: topic.id,
        title: topic.title,
        subs: subs.map((s) => ({ id: s.id, number: subtopicInfo(s.id)!.number, title: s.shortTitle ?? s.title })),
      })),
    [level],
  );

  return (
    <TaskMapView
      levelLabel={EXAM_TYPE_LABEL[level]}
      exams={exams}
      matrix={matrix}
      groups={groups}
      colLabel={colLabel}
      toneLimits={[2, 4, 6]}
      papersMenu="OH-feladatsorok"
      onOpenSubtopic={onOpenSubtopic}
    />
  );
}
