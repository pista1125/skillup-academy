import type { AdmissionSubtopicContent } from '../../../types';
import { hatvanyokTheory } from './theory';
import { hatvanyokExamples } from './examples';
import { hatvanyokQuizHatodik } from './quiz/hatodik';
import { hatvanyokQuizNyolcadik } from './quiz/nyolcadik';

/** 3.9 Pozitív egész kitevőjű hatványok: alap és kitevő, négyzet és köb, 10 hatványai, műveleti sorrend, negatív alap, azonosságok, normálalak, utolsó számjegy. */
export const hatvanyokSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-hatvanyok',
  title: 'Pozitív egész kitevőjű hatványok',
  shortTitle: 'Hatványok',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'A hatvány jelentése (négyzet, köb), a 10 hatványai, egyszerű hatványértékek kiszámítása.',
  requirements9th: 'A hatványozás azonosságai, negatív alap és a zárójel szerepe, hatványok a műveleti sorrendben, normálalak.',
  lesson: hatvanyokTheory,
  workedExamples: hatvanyokExamples,
  practiceQuiz: {
    '6-osztaly': hatvanyokQuizHatodik,
    '9-osztaly': hatvanyokQuizNyolcadik,
  },
};
