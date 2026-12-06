import type { AdmissionSubtopicContent } from '../../../types';
import { testekTheory } from './theory';
import { testekExamples } from './examples';
import { testekQuizNegyedik } from './quiz/negyedik';
import { testekQuizHatodik } from './quiz/hatodik';
import { testekQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 10.7 Testek: felismerés, háló, nézetek, kiskocka-építmények (4., 6. és 8. osztályosoknak).
 */
export const testekSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-testek',
  title: 'Testek: felismerés, háló, nézetek, kiskocka-építmények',
  shortTitle: 'Testek, háló, nézetek',
  level: 0,
  requirements8th:
    'Testek felismerése (kocka, téglatest, gúla, henger, gömb), a kocka hálója, kiskocka-építmények elölről és felülről, hány kiskockából áll.',
  requirements6th:
    'Testek tulajdonságai (lapok, élek, csúcsok), kocka- és téglatesthálók, nézetek, kiskocka-építmények.',
  requirements9th:
    'Testek élei, lapjai, csúcsai, hálók és nézetek, összeragasztott kockák és hasábok szerkezete.',
  lesson: testekTheory,
  workedExamples: testekExamples,
  practiceQuiz: {
    '8-osztaly': testekQuizNegyedik,
    '6-osztaly': testekQuizHatodik,
    '9-osztaly': testekQuizNyolcadik,
  },
};
