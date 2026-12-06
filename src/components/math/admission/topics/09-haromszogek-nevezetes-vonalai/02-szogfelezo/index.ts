import type { AdmissionSubtopicContent } from '../../../types';
import { szogfelezoTheory } from './theory';
import { szogfelezoExamples } from './examples';
import { szogfelezoQuizHatodik } from './quiz/hatodik';
import { szogfelezoQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 9.2 Szögfelező, a beírt kör (6. és 8. osztályosoknak).
 */
export const szogfelezoSubtopic: AdmissionSubtopicContent = {
  id: 'a-hvon-szogfelezo',
  title: 'Szögfelező, a beírt kör',
  shortTitle: 'Szögfelező, beírt kör',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A szögfelező szerkesztése, a szögfelező két egyenlő részre osztja a szöget, egyszerű szögszámítás szögfelezővel.',
  requirements9th:
    'A szögfelező mint ponthalmaz (egyenlő távolság a szárak egyenesétől), a belső szögfelezők metszéspontja a beírt kör középpontja, szögszámítás szögfelezőkkel.',
  lesson: szogfelezoTheory,
  workedExamples: szogfelezoExamples,
  practiceQuiz: {
    '6-osztaly': szogfelezoQuizHatodik,
    '9-osztaly': szogfelezoQuizNyolcadik,
  },
};
