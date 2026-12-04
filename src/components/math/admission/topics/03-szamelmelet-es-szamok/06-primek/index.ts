import type { AdmissionSubtopicContent } from '../../../types';
import { primekTheory } from './theory';
import { primekExamples } from './examples';
import { primekQuizHatodik } from './quiz/hatodik';
import { primekQuizNyolcadik } from './quiz/nyolcadik';

/** 3.6 Prímszámok és összetett számok: az 1 és 2 különleges szerepe, Eratoszthenész szitája, prímség eldöntése, paritás és feltételes feladatok. */
export const primekSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-prim',
  title: 'Prímszámok és összetett számok',
  shortTitle: 'Prímszámok',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'A prímszám és az összetett szám fogalma, a prímszámok 50-ig, az 1 és a 2 különleges szerepe.',
  requirements9th: 'Prímszámok 100-ig, prímség eldöntése, prímszámokkal kapcsolatos feltételes feladatok (pl. két prím összege).',
  lesson: primekTheory,
  workedExamples: primekExamples,
  practiceQuiz: {
    '6-osztaly': primekQuizHatodik,
    '9-osztaly': primekQuizNyolcadik,
  },
};
