import type { AdmissionSubtopicContent } from '../../../types';
import { tortreszTheory } from './theory';
import { tortreszExamples } from './examples';
import { tortreszQuizNegyedik } from './quiz/negyedik';
import { tortreszQuizHatodik } from './quiz/hatodik';
import { tortreszQuizNyolcadik } from './quiz/nyolcadik';

/** 2.6 Törtrész és visszakövetkeztetés az egészre: mennyiség törtrésze, mértékegységek, visszafelé az egész, a maradék törtrésze. */
export const tortreszSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-tortresz',
  title: 'Törtrész és visszakövetkeztetés az egészre',
  shortTitle: 'Törtrész, visszafelé az egész',
  level: 0,
  requirements9th:
    'Törtrész és visszakövetkeztetés, a maradék törtrésze több lépésben, visszafelé következtetés fix összeggel, törtrészes szöveges feladatok a felvételi szintjén.',
  requirements6th:
    'Egy mennyiség törtrésze, visszafelé: a részből az egész, a maradék törtrésze, különbségből az egész, törtrészes szöveges feladatok.',
  requirements8th:
    'Egy mennyiség törtrésze (a 24 háromnegyede), fél, negyed, háromnegyed a hétköznapokban: óra, kilogramm, liter, méter; egyszerű visszakövetkeztetés.',
  lesson: tortreszTheory,
  workedExamples: tortreszExamples,
  practiceQuiz: {
    '8-osztaly': tortreszQuizNegyedik,
    '6-osztaly': tortreszQuizHatodik,
    '9-osztaly': tortreszQuizNyolcadik,
  },
};
