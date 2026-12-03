import type { AdmissionSubtopicContent } from '../../../types';
import { atvaltasTheory } from './theory';
import { atvaltasExamples } from './examples';
import { atvaltasQuizHatodik } from './quiz/hatodik';
import { atvaltasQuizNyolcadik } from './quiz/nyolcadik';

/** 2.8 Átváltás, véges és szakaszos tizedes törtek: közönséges ↔ tizedes tört, 2-5 szabály, szakaszos átírás, n-edik jegy. */
export const atvaltasSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-atvaltas',
  title: 'Átváltás, véges és szakaszos tizedes törtek',
  shortTitle: 'Átváltás, szakaszos tizedes törtek',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Közönséges tört átírása tizedes törtté és vissza egyszerű esetekben (1/2, 1/4, 3/5, 0,75, 0,125), bővítés 10/100/1000-re.',
  requirements9th:
    'Átváltás mindkét irányba, véges és végtelen szakaszos tizedes törtek, mikor véges egy tört tizedes alakja, szakaszos tizedes tört átírása törtté, n-edik tizedesjegy.',
  lesson: atvaltasTheory,
  workedExamples: atvaltasExamples,
  practiceQuiz: {
    '6-osztaly': atvaltasQuizHatodik,
    '9-osztaly': atvaltasQuizNyolcadik,
  },
};
