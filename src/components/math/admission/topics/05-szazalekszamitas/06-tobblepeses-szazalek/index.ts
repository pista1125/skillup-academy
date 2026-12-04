import type { AdmissionSubtopicContent } from '../../../types';
import { tobblepesesTheory } from './theory';
import { tobblepesesExamples } from './examples';
import { tobblepesesQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 5.6 Többlépéses százalékos feladatok (csak 8. osztályosoknak: '9-osztaly'):
 * egymást követő százalékos változások, geometriai méretváltozások, kamatos kamat,
 * akciók és árrés összehasonlítása, oldatok keverése/hígítása, szárazanyag-megmaradás,
 * OH 8. osztályos 6. feladat („Írd le a számolás menetét!”).
 */
export const tobblepesesSubtopic: AdmissionSubtopicContent = {
  id: 'a-szaz-tobblepeses',
  title: 'Többlépéses százalékos feladatok',
  shortTitle: 'Többlépéses százalékos feladatok',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Egymás utáni százalékos változások (+20%, majd −20% nem 0), geometriai méretváltozások és kamatos kamat, akciók és ajánlatok összehasonlítása, oldatok keverése és szárazanyag-megmaradás, „írd le a számolás menetét”.',
  lesson: tobblepesesTheory,
  workedExamples: tobblepesesExamples,
  practiceQuiz: {
    '9-osztaly': tobblepesesQuizNyolcadik,
  },
};
