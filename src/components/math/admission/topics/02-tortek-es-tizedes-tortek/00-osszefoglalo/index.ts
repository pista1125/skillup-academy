import type { AdmissionSubtopicContent } from '../../../types';
import { tortekTheory } from './theory';
import { tortekExamples } from './examples';
import { tortekQuizNegyedik } from './quiz/negyedik';
import { tortekQuizHatodik } from './quiz/hatodik';
import { tortekQuizNyolcadik } from './quiz/nyolcadik';

/** 2. témakör, átmeneti összefoglaló lecke – Törtek és tizedes törtek: a tört jelentése, egyenlő törtek, összehasonlítás, műveletek, törtrész, tizedes törtek. */
export const tortekSubtopic: AdmissionSubtopicContent = {
  // Az azonosító a régi „Műveletek törtekkel” altémáé, hogy a kvízeredmények megmaradjanak.
  id: 'a-num-tortek',
  title: 'Törtek és tizedes törtek',
  shortTitle: 'Törtek és tizedes törtek',
  level: 0,
  requirements9th:
    'Közönséges és tizedes törtek biztos használata: bővítés, egyszerűsítés, összehasonlítás, a négy alapművelet (negatív törtekkel is), összetett kifejezések a műveleti sorrend szerint; törtrész és visszakövetkeztetés az egészre, a maradék törtrésze; véges és végtelen szakaszos tizedes törtek, átváltás tört és tizedes tört között.',
  requirements6th:
    'A tört jelentése, bővítés és egyszerűsítés, vegyes szám; törtek összehasonlítása és a négy alapművelet közönséges törtekkel (közös nevező, reciprok); tizedes törtek helyi értéke, összehasonlítása és műveletei; egyszerű átváltás; egy mennyiség törtrésze és visszafelé az egész.',
  requirements8th:
    'A tört jelentése (egész egyenlő részei), számláló és nevező; törtrész kiszámítása (pl. a 24 háromnegyede); egyenlő nevezőjű törtek összehasonlítása és összeadása; fél, negyed, háromnegyed a hétköznapokban (óra, kilogramm, méter).',
  lesson: tortekTheory,
  workedExamples: tortekExamples,
  practiceQuiz: {
    '8-osztaly': tortekQuizNegyedik,
    '6-osztaly': tortekQuizHatodik,
    '9-osztaly': tortekQuizNyolcadik,
  },
};
