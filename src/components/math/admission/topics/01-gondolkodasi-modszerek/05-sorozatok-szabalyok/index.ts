import type { AdmissionSubtopicContent } from '../../../types';
import { sorozatokTheory } from './theory';
import { sorozatokExamples } from './examples';
import { sorozatokQuizNegyedik } from './quiz/negyedik';
import { sorozatokQuizHatodik } from './quiz/hatodik';
import { sorozatokQuizNyolcadik } from './quiz/nyolcadik';

/** 1.5 Sorozatok, szabályok felismerése és folytatása. */
export const sorozatokSubtopic: AdmissionSubtopicContent = {
  id: 'a-logic-sorozatok',
  title: 'Sorozatok, szabályok felismerése és folytatása',
  shortTitle: 'Sorozatok és szabályok',
  level: 0,
  requirements9th:
    'Sorozatok szabályának felismerése és megfogalmazása; ismétlődő minták távoli eleme maradékos osztással; alakzatsorozatok elemzése; állandó különbségű sorozat n-edik tagjának képlete (első tag + (n − 1) · különbség), visszafelé: hányadik tag, tagja-e a sorozatnak; négyzetszámok, háromszögszámok; kapcsolat a lineáris függvénnyel.',
  requirements6th:
    'Számsorozatok szabályának felismerése (hozzáadás, elvétel, szorzás, váltakozó lépések), hiányzó tag pótlása; gyufaszálas és kockás alakzatsorozatok; adott sorszámú (pl. 20.) tag kiszámolása a szabályból; ismétlődő minták 100. eleme maradékos osztással; szabály felismerése táblázatból.',
  requirements8th:
    'Számsorozatok folytatása (hozzáadás, elvétel, szorzás, váltakozó lépések), hiányzó tag pótlása; alakzat- és színminták; a szabály megfogalmazása szavakkal; „számológép” és bemenet–kimenet táblázat kiegészítése; kis sorszámú tag megkeresése.',
  lesson: sorozatokTheory,
  workedExamples: sorozatokExamples,
  practiceQuiz: {
    '8-osztaly': sorozatokQuizNegyedik,
    '6-osztaly': sorozatokQuizHatodik,
    '9-osztaly': sorozatokQuizNyolcadik,
  },
};
