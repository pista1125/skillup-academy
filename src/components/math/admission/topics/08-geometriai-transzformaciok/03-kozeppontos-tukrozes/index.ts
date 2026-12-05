import type { AdmissionSubtopicContent } from '../../../types';
import { kozeppontosExamples } from './examples';
import { kozeppontosQuizNyolcadik } from './quiz/nyolcadik';
import { kozeppontosTheory } from './theory';

/**
 * 8.3 Középpontos tükrözés, középpontos szimmetria (csak 8. osztályosoknak: '9-osztaly').
 */
export const kozeppontosSubtopic: AdmissionSubtopicContent = {
  id: 'a-trans-kozeppontos',
  title: 'Középpontos tükrözés, középpontos szimmetria',
  shortTitle: 'Középpontos tükrözés',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'A középpontos tükrözés szerkesztése és tulajdonságai, középpontosan szimmetrikus alakzatok (paralelogramma, kör), a paralelogramma tulajdonságai ebből.',
  lesson: kozeppontosTheory,
  workedExamples: kozeppontosExamples,
  practiceQuiz: {
    '9-osztaly': kozeppontosQuizNyolcadik,
  },
};
