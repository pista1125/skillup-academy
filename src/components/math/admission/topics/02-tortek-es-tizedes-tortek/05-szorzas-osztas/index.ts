import type { AdmissionSubtopicContent } from '../../../types';
import { szorzasOsztasTheory } from './theory';
import { szorzasOsztasExamples } from './examples';
import { szorzasOsztasQuizHatodik } from './quiz/hatodik';
import { szorzasOsztasQuizNyolcadik } from './quiz/nyolcadik';

/** 2.5 Törtek szorzása és osztása: egész számmal, törttel, reciprok, keresztben egyszerűsítés, vegyes számok, emeletes törtek. */
export const szorzasOsztasSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-szorzas',
  title: 'Törtek szorzása és osztása',
  shortTitle: 'Szorzás és osztás',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Tört szorzása és osztása egész számmal, szorzás és osztás törttel, a reciprok, egyszerűsítés szorzás előtt, vegyes számok.',
  requirements9th:
    'Szorzás és osztás törtekkel és vegyes számokkal, negatív előjelek, reciprok, egyszerűsítés keresztben, emeletes törtek kiszámítása.',
  lesson: szorzasOsztasTheory,
  workedExamples: szorzasOsztasExamples,
  practiceQuiz: {
    '6-osztaly': szorzasOsztasQuizHatodik,
    '9-osztaly': szorzasOsztasQuizNyolcadik,
  },
};
