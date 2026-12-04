import type { AdmissionSubtopicContent } from '../../../types';
import { valtozasTheory } from './theory';
import { valtozasExamples } from './examples';
import { valtozasQuizHatodik } from './quiz/hatodik';
import { valtozasQuizNyolcadik } from './quiz/nyolcadik';

/** 5.5 Százalékos változás: növekedés, csökkenés, akció – teljes tananyag, kidolgozott példák és évfolyamszintű gyakorló kvízek (6. és 8. osztály). */
export const valtozasSubtopic: AdmissionSubtopicContent = {
  id: 'a-szaz-valtozas',
  title: 'Százalékos változás: növekedés, csökkenés, akció',
  shortTitle: 'Százalékos változás',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'Áremelés és leértékelés egy lépésben, a változás összege és az új ár megkülönböztetése, százalékos változás kiszámítása, egyszerű visszaszámolás az eredeti árra következtetéssel.',
  requirements9th: 'Százalékos növekedés és csökkenés szorzóval (· 1,2, · 0,8, · 1,05), visszaszámolás az eredeti értékre osztással, százalék vs. százalékpont, relatív összehasonlítás aszimmetriája.',
  lesson: valtozasTheory,
  workedExamples: valtozasExamples,
  practiceQuiz: {
    '6-osztaly': valtozasQuizHatodik,
    '9-osztaly': valtozasQuizNyolcadik,
  },
};
