import type { AdmissionSubtopicContent } from '../../../types';
import { egyenletekTheory } from './theory';
import { egyenletekExamples } from './examples';
import { egyenletekQuizHatodik } from './quiz/hatodik';
import { egyenletekQuizNyolcadik } from './quiz/nyolcadik';

/** 4.4 Elsőfokú egyenletek: egyenlet és gyök, lebontogatás, mérlegelv, zárójeles és törtes egyenletek, azonosság és ellentmondás, ellenőrzés. */
export const egyenletekSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-egyenletek',
  title: 'Elsőfokú egyenletek',
  shortTitle: 'Elsőfokú egyenletek',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'Egyszerű egyenletek megoldása lebontogatással és a mérlegelvvel, a megoldás ellenőrzése.',
  requirements9th:
    'Elsőfokú egyenletek a mérlegelvvel: zárójeles és törtes egyenletek, mikor nincs vagy végtelen sok megoldás, ellenőrzés.',
  lesson: egyenletekTheory,
  workedExamples: egyenletekExamples,
  practiceQuiz: {
    '6-osztaly': egyenletekQuizHatodik,
    '9-osztaly': egyenletekQuizNyolcadik,
  },
};
