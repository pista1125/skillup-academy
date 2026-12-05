import type { AdmissionSubtopicContent } from '../../../types';
import { korTheory } from './theory';
import { korExamples } from './examples';
import { korQuizHatodik } from './quiz/hatodik';
import { korQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 7.5 A kör és részei, Thalész-tétel:
 * - 6. osztály: a kör és a körlap, középpont, sugár, átmérő, húr, körív, körzővel rajzolás, körök helyzete.
 * - 8. osztály: körcikk, körszelet, szelő, érintő merőlegessége, Thalész-tétel és alkalmazása szögszámításban.
 */
export const korSubtopic: AdmissionSubtopicContent = {
  id: 'a-geo-kor',
  title: 'A kör és részei, Thalész-tétel',
  shortTitle: 'A kör, Thalész-tétel',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'A kör és a körlap, középpont, sugár, átmérő, húr, körzővel rajzolás.',
  requirements9th:
    'A kör részei (húr, érintő, körcikk, körszelet), az érintő merőleges a sugárra, a Thalész-tétel és alkalmazása szögszámításban.',
  lesson: korTheory,
  workedExamples: korExamples,
  practiceQuiz: {
    '6-osztaly': korQuizHatodik,
    '9-osztaly': korQuizNyolcadik,
  },
};
