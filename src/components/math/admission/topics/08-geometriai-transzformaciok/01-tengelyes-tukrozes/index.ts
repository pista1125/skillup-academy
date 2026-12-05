import type { AdmissionSubtopicContent } from '../../../types';
import { tengelyesTheory } from './theory';
import { tengelyesExamples } from './examples';
import { tengelyesQuizNegyedik } from './quiz/negyedik';
import { tengelyesQuizHatodik } from './quiz/hatodik';
import { tengelyesQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 8.1 Tengelyes tükrözés, tengelyes szimmetria (4., 6. és 8. osztályosoknak).
 */
export const tengelyesSubtopic: AdmissionSubtopicContent = {
  id: 'a-trans-tengelyes',
  title: 'Tengelyes tükrözés, tengelyes szimmetria',
  shortTitle: 'Tengelyes tükrözés, szimmetria',
  level: 0,
  requirements8th:
    'Tükörkép rajzolása négyzethálón, szimmetrikus alakzatok és betűk felismerése, a szimmetriatengely megkeresése.',
  requirements6th:
    'Tengelyes tükrözés négyzethálón és szerkesztéssel, a tükrözés tulajdonságai (távolságtartás, merőleges a tengelyre), szimmetriatengelyek száma.',
  requirements9th:
    'A tengelyes tükrözés tulajdonságai, tengelyesen szimmetrikus háromszögek és négyszögek, szimmetriatengelyek a sokszögekben, alkalmazás szögszámításban.',
  lesson: tengelyesTheory,
  workedExamples: tengelyesExamples,
  practiceQuiz: {
    '8-osztaly': tengelyesQuizNegyedik,
    '6-osztaly': tengelyesQuizHatodik,
    '9-osztaly': tengelyesQuizNyolcadik,
  },
};
