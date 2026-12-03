import type { AdmissionSubtopicContent } from '../../../types';
import { tizedesTheory } from './theory';
import { tizedesExamples } from './examples';
import { tizedesQuizHatodik } from './quiz/hatodik';
import { tizedesQuizNyolcadik } from './quiz/nyolcadik';

/** 2.7 Tizedes törtek: helyi érték, összehasonlítás, műveletek, ·10/100/1000, tizedes osztás, becslés. */
export const tizedesSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-tizedes',
  title: 'Tizedes törtek',
  shortTitle: 'Tizedes törtek',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A tizedes törtek helyi értéke, összehasonlítása, összeadás, kivonás, szorzás és osztás, szorzás és osztás 10-zel, 100-zal, 1000-rel.',
  requirements9th:
    'Biztos számolás tizedes törtekkel, negatív tizedes törtek, tizedes tört szorzása és osztása tizedes törttel, becslés.',
  lesson: tizedesTheory,
  workedExamples: tizedesExamples,
  practiceQuiz: {
    '6-osztaly': tizedesQuizHatodik,
    '9-osztaly': tizedesQuizNyolcadik,
  },
};
