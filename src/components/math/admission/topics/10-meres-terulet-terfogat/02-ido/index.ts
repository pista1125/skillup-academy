import type { AdmissionSubtopicContent } from '../../../types';
import { idoTheory } from './theory';
import { idoExamples } from './examples';
import { idoQuizNegyedik } from './quiz/negyedik';
import { idoQuizHatodik } from './quiz/hatodik';
import { idoQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 10.2 Idő: időpont, időtartam (4., 6. és 8. osztályosoknak).
 */
export const idoSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-ido',
  title: 'Idő: időpont, időtartam',
  shortTitle: 'Idő: időpont, időtartam',
  level: 0,
  requirements8th:
    'Óra, perc, másodperc, nap, hét; az óra leolvasása, időtartam kiszámítása (mikor ér oda?), menetrend olvasása.',
  requirements6th:
    'Átváltás a 60-as váltószámmal, időtartam éjfélen át, törtrész órából (3/4 óra = 45 perc), menetrendes feladatok.',
  requirements9th:
    'Időpontok és időtartamok vegyes alakban és tizedes törtként (1,25 óra), időzónák egyszerű esetben, idő a mozgásos feladatokban.',
  lesson: idoTheory,
  workedExamples: idoExamples,
  practiceQuiz: {
    '8-osztaly': idoQuizNegyedik,
    '6-osztaly': idoQuizHatodik,
    '9-osztaly': idoQuizNyolcadik,
  },
};
