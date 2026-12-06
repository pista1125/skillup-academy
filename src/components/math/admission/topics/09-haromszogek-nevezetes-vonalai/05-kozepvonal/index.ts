import type { AdmissionSubtopicContent } from '../../../types';
import { kozepvonalExamples } from './examples';
import { kozepvonalQuizNyolcadik } from './quiz/nyolcadik';
import { kozepvonalTheory } from './theory';

/**
 * 9.5 Középvonal (csak 8. osztályosoknak: '9-osztaly').
 */
export const kozepvonalSubtopic: AdmissionSubtopicContent = {
  id: 'a-hvon-kozepvonal',
  title: 'Középvonal',
  shortTitle: 'Középvonal',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'A háromszög középvonala párhuzamos a harmadik oldallal és fele akkora; a középvonalak négy egybevágó háromszögre bontják a háromszöget.',
  lesson: kozepvonalTheory,
  workedExamples: kozepvonalExamples,
  practiceQuiz: {
    '9-osztaly': kozepvonalQuizNyolcadik,
  },
};
