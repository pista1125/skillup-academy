import type { AdmissionSubtopicContent } from '../../../types';
import { forgatasExamples } from './examples';
import { forgatasQuizNyolcadik } from './quiz/nyolcadik';
import { forgatasTheory } from './theory';

/**
 * 8.4 Forgatás (csak 8. osztályosoknak: '9-osztaly'):
 * forgatás adott pont körül +90°-kal, -90°-kal és 180°-kal négyzethálón és síkban,
 * a forgatás tulajdonságai, forgásszimmetrikus alakzatok és szögszámítás forgatás után.
 */
export const forgatasSubtopic: AdmissionSubtopicContent = {
  id: 'a-trans-forgatas',
  title: 'Forgatás',
  shortTitle: 'Forgatás',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Forgatás adott pont körül 90°-kal és 180°-kal rácson, a forgatás tulajdonságai, forgásszimmetrikus alakzatok, szögek forgatás után.',
  lesson: forgatasTheory,
  workedExamples: forgatasExamples,
  practiceQuiz: {
    '9-osztaly': forgatasQuizNyolcadik,
  },
};
