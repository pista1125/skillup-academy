import type { AdmissionSubtopicContent } from '../../../types';
import { sulyvonalTheory } from './theory';
import { sulyvonalExamples } from './examples';
import { sulyvonalQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 9.4 Súlyvonal, súlypont (csak 8. osztályosoknak).
 */
export const sulyvonalSubtopic: AdmissionSubtopicContent = {
  id: 'a-hvon-sulyvonal',
  title: 'Súlyvonal, súlypont',
  shortTitle: 'Súlyvonal, súlypont',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'A súlyvonal (csúcsot a szemközti oldal felezőpontjával összekötő szakasz), a súlypont harmadolja a súlyvonalakat, a súlyvonal két egyenlő területű részre osztja a háromszöget.',
  lesson: sulyvonalTheory,
  workedExamples: sulyvonalExamples,
  practiceQuiz: {
    '9-osztaly': sulyvonalQuizNyolcadik,
  },
};
