import type { AdmissionSubtopicContent } from '../../../types';
import { helyiertekTheory } from './theory';
import { helyiertekExamples } from './examples';
import { helyiertekQuizNegyedik } from './quiz/negyedik';
import { helyiertekQuizHatodik } from './quiz/hatodik';
import { helyiertekQuizNyolcadik } from './quiz/nyolcadik';

/** 3.1 Számok és helyi érték: tízes számrendszer, alaki/helyi/valódi érték, számszomszédok, tizedes helyi érték, számkártyák és számjegyes feltételek. */
export const helyiertekSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-helyiertek',
  title: 'Számok és helyi érték',
  shortTitle: 'Számok és helyi érték',
  level: 0,
  requirements9th:
    'Számok szerkezete ($10a + b$, $100a + 10b + c$), számjegyek felcserélése, számjegyek összege és szorzata, számjegyes feltételekkel megadott számok keresése és szisztematikus megszámolása, a helyi érték és a tizedesvessző eltolása a tizedes törteknél is.',
  requirements6th:
    'Nagy számok (milliók) írása és olvasása hármas tagolással, helyiérték-táblázat, alaki/helyi/valódi érték, tizedes törtek helyi értékei és 10/100/1000-rel szorzás-osztás, számszomszédok, számképzés adott számjegyekből és számjegyes feltételek (legnagyobb, legkisebb, páros).',
  requirements8th:
    'Számok írása és olvasása 10 000-ig (100 000-ig), alaki, helyi és valódi érték, helyiértékes felbontás, egyes/tízes/százas/ezres számszomszédok, számképzés számkártyákból (0-val nem kezdődhet, páros/páratlan), egyszerű számjegyes feltételek.',
  lesson: helyiertekTheory,
  workedExamples: helyiertekExamples,
  practiceQuiz: {
    '8-osztaly': helyiertekQuizNegyedik,
    '6-osztaly': helyiertekQuizHatodik,
    '9-osztaly': helyiertekQuizNyolcadik,
  },
};
