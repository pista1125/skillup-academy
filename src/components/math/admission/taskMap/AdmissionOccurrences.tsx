import { ExamOccurrencesView } from '../../shared/prep/ExamOccurrencesView';
import type { ExamType } from '../types';
import { mappedExams, ohPdf, ohShortTitle, tasksForSubtopic } from './ohTaskMap';

const GRADE: Record<ExamType, string> = { '9-osztaly': 'a 8. osztályos', '6-osztaly': 'a 6. osztályos', '8-osztaly': 'a 4. osztályos' };

/** „Ez volt a felvételin” sáv az altéma tananyaga alatt. */
export function AdmissionOccurrences({ subtopicId, level }: { subtopicId: string; level: ExamType }) {
  return (
    <ExamOccurrencesView
      key={subtopicId}
      title="Ez volt a felvételin"
      hits={tasksForSubtopic(subtopicId, level)}
      examCount={mappedExams(level).length}
      source={`${GRADE[level]} központi írásbelikben`}
      examTitle={ohShortTitle}
      pdf={ohPdf}
    />
  );
}
