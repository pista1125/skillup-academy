import type { AdmissionSubtopicContent } from '../../../types';
import { grafikonokTheory } from './theory';
import { grafikonokExamples } from './examples';
import { grafikonokQuizHatodik } from './quiz/hatodik';
import { grafikonokQuizNyolcadik } from './quiz/nyolcadik';

/** 6.4 Hozzárendelések, táblázatok, grafikonok – teljes tananyag, kidolgozott példák és évfolyamszintű gyakorló kvízek (6. és 8. osztály). */
export const grafikonokSubtopic: AdmissionSubtopicContent = {
  id: 'a-fug-grafikonok',
  title: 'Hozzárendelések, táblázatok, grafikonok',
  shortTitle: 'Hozzárendelések, grafikonok',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Hozzárendelési szabály felismerése szövegből és táblázatból, értéktáblázat kitöltése, pontgrafikon és vonalgrafikon olvasása (idő–út, hőmérséklet, töltés/ürülés).',
  requirements9th:
    'Hozzárendelési szabály és függvényérték (f(x)) táblázatból és grafikonról, grafikon rajzolása és értelmezése, szakaszos idő–út grafikon elemzése (megállás, szakaszonkénti és átlagsebesség, találkozás).',
  lesson: grafikonokTheory,
  workedExamples: grafikonokExamples,
  practiceQuiz: {
    '6-osztaly': grafikonokQuizHatodik,
    '9-osztaly': grafikonokQuizNyolcadik,
  },
};
