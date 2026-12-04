import type { AdmissionSubtopicContent } from '../../../types';
import { szazalekAlapokTheory } from './theory';
import { szazalekAlapokExamples } from './examples';
import { szazalekAlapokQuizHatodik } from './quiz/hatodik';
import { szazalekAlapokQuizNyolcadik } from './quiz/nyolcadik';

/** 5.4 A százalék: százalékérték, alap, százalékláb – teljes tananyag, kidolgozott példák és évfolyamszintű gyakorló kvízek (6. és 8. osztály). */
export const szazalekAlapokSubtopic: AdmissionSubtopicContent = {
  id: 'a-szaz-alapok',
  title: 'A százalék: százalékérték, alap, százalékláb',
  shortTitle: 'A százalék alapjai',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A százalék mint századrész (1% = 1/100), nevezetes százalékok (10%, 20%, 25%, 50%, 75%) és fejszámolás, a százalékérték, a százalékalap és a százalékláb kiszámítása következtetéssel.',
  requirements9th:
    'Átváltás százalék, tört és tizedes tört között (100%-nál nagyobb és 1%-nál kisebb értékekkel is, pl. 12,5%, 150%, 0,4%), a százalékérték, a százalékalap és a százalékláb kiszámítása szorzóval és a százalékháromszöggel, összehasonlító feladatok.',
  lesson: szazalekAlapokTheory,
  workedExamples: szazalekAlapokExamples,
  practiceQuiz: {
    '6-osztaly': szazalekAlapokQuizHatodik,
    '9-osztaly': szazalekAlapokQuizNyolcadik,
  },
};
