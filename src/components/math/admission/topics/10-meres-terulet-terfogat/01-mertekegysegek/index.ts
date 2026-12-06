import type { AdmissionSubtopicContent } from '../../../types';
import { mertekegysegekTheory } from './theory';
import { mertekegysegekExamples } from './examples';
import { mertekegysegekQuizNegyedik } from './quiz/negyedik';
import { mertekegysegekQuizHatodik } from './quiz/hatodik';
import { mertekegysegekQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 10.1 Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás (4., 6. és 8. osztályosoknak).
 */
export const mertekegysegekSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-mertkegységek', // a régi altéma azonosítója (ékezettel), a korábbi eredmények miatt
  title: 'Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás',
  shortTitle: 'Mértékegységek, átváltás',
  level: 0,
  requirements8th:
    'A hosszúság (mm, cm, dm, m, km), a tömeg (g, dkg, kg) és az űrtartalom (ml, dl, l) mértékegységei, átváltás, a megfelelő mértékegység kiválasztása.',
  requirements6th:
    'Átváltás a hosszúság, a tömeg (g–t) és az űrtartalom (ml–hl) mértékegységei között, vegyes alakok (3 m 25 cm), hiányzó mérőszámok pótlása.',
  requirements9th:
    'Biztos átváltás vegyes mértékegységekkel és tizedes törtekkel, „tedd igazzá az egyenlőséget” típusú feladatok.',
  lesson: mertekegysegekTheory,
  workedExamples: mertekegysegekExamples,
  practiceQuiz: {
    '8-osztaly': mertekegysegekQuizNegyedik,
    '6-osztaly': mertekegysegekQuizHatodik,
    '9-osztaly': mertekegysegekQuizNyolcadik,
  },
};
