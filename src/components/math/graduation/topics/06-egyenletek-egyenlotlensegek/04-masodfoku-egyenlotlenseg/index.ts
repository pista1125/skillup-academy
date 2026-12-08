import type { GraduationSubtopic } from '../../../types';
import { masodfokuEgyenlotlensegTheory } from './theory';
import { masodfokuEgyenlotlensegExamples } from './examples';
import { masodfokuEgyenlotlensegQuizKozep } from './quiz/kozep';
import { masodfokuEgyenlotlensegQuizEmelt } from './quiz/emelt';

/** 6.4 Másodfokú egyenlőtlenségek: parabola-módszer, intervallumok, D = 0 és D < 0; emelten törtes egyenlőtlenségek, rendszerek, paraméteres feladatok. */
export const masodfokuEgyenlotlensegSubtopic: GraduationSubtopic = {
  id: 'e-masodfoku-egyenlotlenseg',
  title: 'Másodfokú egyenlőtlenségek',
  requirementsKozep: 'Másodfokú egyenlőtlenség megoldása a parabola segítségével (gyökök, nyílásirány), a megoldás megadása intervallummal.',
  requirementsEmelt: 'A középszint anyaga, továbbá törtes (hányados alakú) egyenlőtlenségek és egyenlőtlenségrendszerek előjelvizsgálattal.',
  lesson: masodfokuEgyenlotlensegTheory,
  workedExamples: masodfokuEgyenlotlensegExamples,
  practiceQuiz: { kozep: masodfokuEgyenlotlensegQuizKozep, emelt: masodfokuEgyenlotlensegQuizEmelt },
};
