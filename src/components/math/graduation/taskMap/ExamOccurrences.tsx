import { ExamOccurrencesView } from '../../shared/prep/ExamOccurrencesView';
import type { GradLevel } from '../types';
import { pdfUrl } from '../archive/ohExams';
import { examShortTitle, mappedExams, parseExamKey, tasksForSubtopic } from './ohTaskMap';

/** „Ez volt az érettségin” sáv az altéma tananyaga alatt. */
export function ExamOccurrences({ subtopicId, level }: { subtopicId: string; level: GradLevel }) {
  return (
    <ExamOccurrencesView
      title="Ez volt az érettségin"
      hits={tasksForSubtopic(subtopicId, level)}
      examCount={mappedExams(level).length}
      source={level === 'kozep' ? 'a középszintű írásbelikben' : 'az emelt szintű írásbelikben'}
      examTitle={examShortTitle}
      pdf={(key, type) => pdfUrl(parseExamKey(key), type)}
    />
  );
}
