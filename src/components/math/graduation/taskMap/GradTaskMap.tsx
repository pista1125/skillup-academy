import { useMemo } from 'react';
import { TaskMapView } from '../../shared/prep/TaskMapView';
import { graduationBlocks, graduationTopics, subtopicNumber, visibleSubtopics } from '../registry';
import type { GradLevel } from '../types';
import { mappedExams, parseExamKey, subtopicExamMatrix } from './ohTaskMap';

const colLabel = (key: string) => {
  const e = parseExamKey(key);
  return { top: `'${String(e.year).slice(2)}`, bottom: e.session === 'maj' ? 'máj' : 'okt' };
};

/** Feladattérkép: melyik altémából hány pontot kérdeztek az egyes OH-érettségikben. */
export function GradTaskMap({ level, onOpenSubtopic }: { level: GradLevel; onOpenSubtopic: (subtopicId: string) => void }) {
  const exams = useMemo(() => mappedExams(level), [level]);
  const matrix = useMemo(() => subtopicExamMatrix(level), [level]);
  const groups = useMemo(
    () =>
      graduationBlocks
        .map((b) => ({
          id: b.id,
          title: b.title,
          subs: graduationTopics
            .filter((t) => t.block === b.id)
            .flatMap((t) => visibleSubtopics(t, level).map((s) => ({ id: s.id, number: subtopicNumber(t, s), title: s.shortTitle ?? s.title }))),
        }))
        .filter((g) => g.subs.length > 0),
    [level],
  );

  return (
    <TaskMapView
      levelLabel={level === 'kozep' ? 'középszint' : 'emelt szint'}
      exams={exams}
      matrix={matrix}
      groups={groups}
      colLabel={colLabel}
      toneLimits={[3, 6, 12]}
      papersMenu="Érettségi feladatsorok"
      onOpenSubtopic={onOpenSubtopic}
    />
  );
}
