import type { AdmissionSubtopicContent } from '../../../types';
import { osszeszamolasTheory } from './theory';
import { osszeszamolasExamples } from './examples';
import { osszeszamolasQuizNegyedik } from './quiz/negyedik';
import { osszeszamolasQuizHatodik } from './quiz/hatodik';
import { osszeszamolasQuizNyolcadik } from './quiz/nyolcadik';

/** 1.3 Összeszámolás: rendszeres felsorolás, ágrajz, táblázat, szorzási szabály. */
export const osszeszamolasSubtopic: AdmissionSubtopicContent = {
  // Az azonosító a régi „Elemi kombinatorika” altémáé, hogy a kvízeredmények megmaradjanak.
  id: 'a-comb-elemi',
  title: 'Összeszámolás: rendszeres felsorolás, ágrajz, szorzási szabály',
  shortTitle: 'Összeszámolás, ágrajz, szorzási szabály',
  level: 0,
  requirements9th:
    'Összeszámolási feladatok megoldása rendszeres felsorolással, ágrajzzal, táblázattal és a szorzási szabállyal; feltételek kezelése, esetszétválasztás, komplementer számolás.',
  requirements6th:
    'Lehetőségek rendszeres felsorolása, ágrajz és táblázat használata; a szorzási szabály alkalmazása egyszerű helyzetekben (menü, kód, számkártyák).',
  requirements8th:
    'Lehetőségek rendszeres felsorolása számkártyákkal, színekkel, tárgyakkal; egyszerű ágrajz; „minden ágon ugyanannyi” → szorzás.',
  lesson: osszeszamolasTheory,
  workedExamples: osszeszamolasExamples,
  practiceQuiz: {
    '8-osztaly': osszeszamolasQuizNegyedik,
    '6-osztaly': osszeszamolasQuizHatodik,
    '9-osztaly': osszeszamolasQuizNyolcadik,
  },
};
