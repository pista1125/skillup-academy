import type { AdmissionSubtopicContent } from '../../../types';
import { sikidomokTeruleteExamples } from './examples';
import { sikidomokTeruleteQuizNyolcadik } from './quiz/nyolcadik';
import { sikidomokTeruleteTheory } from './theory';

/**
 * 10.5 Háromszög, paralelogramma, trapéz, deltoid területe (csak 8. osztályosoknak: '9-osztaly').
 */
export const sikidomokTeruleteSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-sikidomok',
  title: 'Háromszög, paralelogramma, trapéz, deltoid területe',
  shortTitle: 'Síkidomok területe',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'A háromszög, a paralelogramma, a trapéz, a rombusz és a deltoid területe, a képletek levezetése darabolással, összetett síkidomok területe.',
  lesson: sikidomokTeruleteTheory,
  workedExamples: sikidomokTeruleteExamples,
  practiceQuiz: {
    '9-osztaly': sikidomokTeruleteQuizNyolcadik,
  },
};
