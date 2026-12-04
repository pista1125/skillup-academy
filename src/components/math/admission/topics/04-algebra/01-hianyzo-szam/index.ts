import type { AdmissionSubtopicContent } from '../../../types';
import { hianyzoSzamTheory } from './theory';
import { hianyzoSzamExamples } from './examples';
import { hianyzoSzamQuizNegyedik } from './quiz/negyedik';
import { hianyzoSzamQuizHatodik } from './quiz/hatodik';
import { hianyzoSzamQuizNyolcadik } from './quiz/nyolcadik';

/** 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke. */
export const hianyzoSzamSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-hianyzo-szam',
  title: 'Hiányzó szám, nyitott mondatok, alakzatok értéke',
  shortTitle: 'Hiányzó szám, alakzatok értéke',
  level: 0,
  requirements8th:
    'Hiányzó szám keresése és nyitott mondatok (☐ + 7 = 15, 4 · ☐ = 36, 42 − ☐ = 19, 72 : ☐ = 8), műveletek megfordítása több lépésben, „alakzatok értéke” rejtvények, számpiramis, keresztrejtvény-tábla.',
  requirements6th:
    'Többlépcsős és előjeles nyitott mondatok, többismeretlenes alakzatrendszerek (különbségmódszer és behelyettesítés), átmenet a betűs egyenletekbe, számpiramis és visszahelyettesítéses ellenőrzés.',
  requirements9th:
    'Összetett, előjeles és törtrészes nyitott mondatok visszafejtése, 2–3 ismeretlenes alakzatrendszerek (különbség-, összeadásos és behelyettesítő módszer), előjeles és szorzós számpiramisok, közvetlen híd az elsőfokú egyenletekhez.',
  lesson: hianyzoSzamTheory,
  workedExamples: hianyzoSzamExamples,
  practiceQuiz: {
    '8-osztaly': hianyzoSzamQuizNegyedik,
    '6-osztaly': hianyzoSzamQuizHatodik,
    '9-osztaly': hianyzoSzamQuizNyolcadik,
  },
};
