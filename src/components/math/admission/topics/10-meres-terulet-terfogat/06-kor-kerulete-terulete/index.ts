import type { AdmissionSubtopicContent } from '../../../types';
import { korKeruleteExamples } from './examples';
import { korKeruleteQuizNyolcadik } from './quiz/nyolcadik';
import { korKeruleteTheory } from './theory';

/**
 * 10.6 A kör kerülete és területe (csak 8. osztályosoknak: '9-osztaly').
 */
export const korKeruleteSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-kor',
  title: 'A kör kerülete és területe',
  shortTitle: 'A kör kerülete és területe',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'A kör kerülete és területe, a π közelítő értéke, félkör és negyedkör, körből és sokszögből összetett alakzatok.',
  lesson: korKeruleteTheory,
  workedExamples: korKeruleteExamples,
  practiceQuiz: {
    '9-osztaly': korKeruleteQuizNyolcadik,
  },
};
