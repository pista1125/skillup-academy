import type { AdmissionSubtopicContent } from '../../../types';
import { oszthatosagTheory } from './theory';
import { oszthatosagExamples } from './examples';
import { oszthatosagQuizNegyedik } from './quiz/negyedik';
import { oszthatosagQuizHatodik } from './quiz/hatodik';
import { oszthatosagQuizNyolcadik } from './quiz/nyolcadik';

/** 3.4 Oszthatósági szabályok: paritás, 2/3/4/5/6/8/9/10/12/15/18/25/36/45/100/1000, összetett oszthatóság, hiányzó jegyek, 11-es szabály. */
export const oszthatosagSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-oszthatosag',
  title: 'Oszthatósági szabályok',
  shortTitle: 'Oszthatósági szabályok',
  level: 0,
  requirements9th:
    'Az oszthatósági szabályok (2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 25, 36, 45, 100, 1000) és az összetett oszthatóság relatív prím felbontással (pl. 12 = 3 · 4, nem 2 · 6), két hiányzó számjegy pótlása, a feltételeknek megfelelő számok megszámolása, paritási érvelés és kitekintés a 11-gyel oszthatóságra.',
  requirements6th:
    'Oszthatóság 2-vel, 3-mal, 4-gyel, 5-tel, 6-tal, 9-cel, 10-zel, 25-tel és 100-zal; hiányzó számjegy pótlása, hogy a szám osztható legyen; számkártyás és szöveges oszthatósági feladatok.',
  requirements8th:
    'Páros és páratlan számok, paritás műveleteknél (összeg, különbség, szorzat), oszthatóság 2-vel, 5-tel és 10-zel az utolsó számjegy alapján, számkártyás és hétköznapi oszthatósági feladatok.',
  lesson: oszthatosagTheory,
  workedExamples: oszthatosagExamples,
  practiceQuiz: {
    '8-osztaly': oszthatosagQuizNegyedik,
    '6-osztaly': oszthatosagQuizHatodik,
    '9-osztaly': oszthatosagQuizNyolcadik,
  },
};
