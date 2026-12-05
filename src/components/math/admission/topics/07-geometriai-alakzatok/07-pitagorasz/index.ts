import type { AdmissionSubtopicContent } from '../../../types';
import { pitagoraszTheory } from './theory';
import { pitagoraszExamples } from './examples';
import { pitagoraszQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 7.7 Pitagorasz-tétel (csak 8. osztályosoknak: '9-osztaly'):
 * a Pitagorasz-tétel és megfordítása, hiányzó oldal kiszámítása,
 * alkalmazás téglalapban, négyzetben, rombuszban, egyenlő szárú háromszögben és trapézban.
 */
export const pitagoraszSubtopic: AdmissionSubtopicContent = {
  id: 'a-geo-pitagorasz',
  title: 'Pitagorasz-tétel',
  shortTitle: 'Pitagorasz-tétel',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'A Pitagorasz-tétel és megfordítása, hiányzó oldal kiszámítása, derékszögű-e a háromszög, alkalmazás téglalapban, rombuszban, egyenlő szárú háromszögben.',
  lesson: pitagoraszTheory,
  workedExamples: pitagoraszExamples,
  practiceQuiz: {
    '9-osztaly': pitagoraszQuizNyolcadik,
  },
};
