import type { AdmissionSubtopicContent } from '../../../types';
import { hianyzoSzamTheory } from './theory';
import { hianyzoSzamExamples } from './examples';
import { hianyzoSzamQuizNegyedik } from './quiz/negyedik';
import { hianyzoSzamQuizHatodik } from './quiz/hatodik';

/** 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke. */
export const hianyzoSzamSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-hianyzo-szam',
  title: 'Hiányzó szám, nyitott mondatok, alakzatok értéke',
  shortTitle: 'Hiányzó szám, alakzatok értéke',
  level: 0,
  levels: ['8-osztaly', '6-osztaly'],
  requirements8th:
    'Hiányzó szám keresése és nyitott mondatok (☐ + 7 = 15, 4 · ☐ = 36, 42 − ☐ = 19, 72 : ☐ = 8), műveletek megfordítása több lépésben, „alakzatok értéke” rejtvények, számpiramis, keresztrejtvény-tábla.',
  requirements6th:
    'Többlépcsős és előjeles nyitott mondatok, többismeretlenes alakzatrendszerek (különbségmódszer és behelyettesítés), átmenet a betűs egyenletekbe, számpiramis és visszahelyettesítéses ellenőrzés.',
  requirements9th: '',
  lesson: hianyzoSzamTheory,
  workedExamples: hianyzoSzamExamples,
  practiceQuiz: {
    '8-osztaly': hianyzoSzamQuizNegyedik,
    '6-osztaly': hianyzoSzamQuizHatodik,
  },
};
