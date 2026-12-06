import type { AdmissionSubtopicContent } from '../../../types';
import { adatokTheory } from './theory';
import { adatokExamples } from './examples';
import { adatokQuizNegyedik } from './quiz/negyedik';
import { adatokQuizHatodik } from './quiz/hatodik';
import { adatokQuizNyolcadik } from './quiz/nyolcadik';

/** 11.1 Adatok gyűjtése és rendezése, táblázatok. */
export const adatokSubtopic: AdmissionSubtopicContent = {
  id: 'a-stat-adatok',
  title: 'Adatok gyűjtése és rendezése, táblázatok',
  shortTitle: 'Adatok, táblázatok',
  level: 0,
  requirements8th:
    'Adatok gyűjtése strigulázással (5-ös csoportok), gyakorisági táblázat kitöltése és olvasása, menetrend és órarend olvasása, időtartam számítása, rangsor, legtöbb és legkevesebb, egyszerű kétváltozós táblázatok.',
  requirements6th:
    'Gyakorisági táblázat, adatok rendezése, táblázatból kiolvasott különbségek és változások, több hiányzó cellás kereszttáblák, relatív gyakoriság (tört, tizedes tört, százalék).',
  requirements9th:
    'Adatok rendezése és osztályközös csoportosítása ([a; b) intervallumhatárok), gyakoriság és relatív gyakoriság oda-vissza számítása, összetett kereszttáblák és feltételes arányok értelmezése.',
  lesson: adatokTheory,
  workedExamples: adatokExamples,
  practiceQuiz: {
    '8-osztaly': adatokQuizNegyedik,
    '6-osztaly': adatokQuizHatodik,
    '9-osztaly': adatokQuizNyolcadik,
  },
};
