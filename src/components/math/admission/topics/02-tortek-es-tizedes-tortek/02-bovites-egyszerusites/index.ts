import type { AdmissionSubtopicContent } from '../../../types';
import { bovitesTheory } from './theory';
import { bovitesExamples } from './examples';
import { bovitesQuizNegyedik } from './quiz/negyedik';
import { bovitesQuizHatodik } from './quiz/hatodik';
import { bovitesQuizNyolcadik } from './quiz/nyolcadik';

/** 2.2 Törtek bővítése és egyszerűsítése: egyenlő törtek, bővítés, egyszerűsítés, legegyszerűbb alak, hiányzó tagok, feltételes törtek. */
export const bovitesSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-bovites',
  title: 'Törtek bővítése és egyszerűsítése',
  shortTitle: 'Bővítés és egyszerűsítés',
  level: 0,
  requirements9th:
    'Bővítés és egyszerűsítés biztosan, egyszerűsítés a legnagyobb közös osztóval (LNKO), szorzatalak és negatív törtek egyszerűsítése, vegyes számok törtrészének egyszerűsítése, egyenlő törtek keresése feltételekkel.',
  requirements6th:
    'Bővítés és egyszerűsítés szabálya, egyenlő törtek, a tört legegyszerűbb alakja, hiányzó számláló vagy nevező megkeresése (két lépésben is), bővítés kerek nevezőre (10, 100), vegyes számok egyszerűsítése.',
  requirements8th:
    'Egyenlő törtek felismerése képről (1/2 = 2/4 = 4/8, 1/3 = 2/6, 3/4 = 6/8), egyszerű bővítés (továbbosztás) és egyszerűsítés (összevonás) képpel és kis számokkal.',
  lesson: bovitesTheory,
  workedExamples: bovitesExamples,
  practiceQuiz: {
    '8-osztaly': bovitesQuizNegyedik,
    '6-osztaly': bovitesQuizHatodik,
    '9-osztaly': bovitesQuizNyolcadik,
  },
};
