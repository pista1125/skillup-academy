import type { AdmissionSubtopicContent } from '../../../types';
import { szogszamitasExamples } from './examples';
import { szogszamitasQuizNyolcadik } from './quiz/nyolcadik';
import { szogszamitasTheory } from './theory';

/**
 * 7.6 Szögszámítás összetett ábrákon (csak 8. osztályosoknak: '9-osztaly'):
 * láncolt egyenlő szárú háromszögek, párhuzamos egyenesek, külső szögek,
 * szögfelező és merőleges szakaszok együttes alkalmazása, egyenletes szögszámítás.
 */
export const szogszamitasSubtopic: AdmissionSubtopicContent = {
  id: 'a-geo-szogszamitas',
  title: 'Szögszámítás összetett ábrákon',
  shortTitle: 'Szögszámítás összetett ábrákon',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Láncolt egyenlő szárú háromszögek, párhuzamos egyenesek, szögfelező és külső szög együtt; a lépések sorrendje és indoklása ábrán.',
  lesson: szogszamitasTheory,
  workedExamples: szogszamitasExamples,
  practiceQuiz: {
    '9-osztaly': szogszamitasQuizNyolcadik,
  },
};
