import type { GraduationSubtopic } from '../../../types';
import { kombinacioTheory } from './theory';
import { kombinacioExamples } from './examples';
import { kombinacioQuizKozep } from './quiz/kozep';
import { kombinacioQuizEmelt } from './quiz/emelt';

/** 2.3 Kombináció, binomiális együtthatók: kiválasztás sorrend nélkül, Pascal-háromszög; emelten ismétléses kombináció, binomiális tétel. */
export const kombinacioSubtopic: GraduationSubtopic = {
  id: 'e-kombinacio',
  title: 'Kombináció, binomiális együtthatók',
  shortTitle: 'Kombináció',
  requirementsKozep:
    'Kiválasztás sorrend nélkül, az „n alatt a k” jelölés és kiszámítása számológéppel, Pascal-háromszög; tipikus feladatok (csapatválasztás, kézfogások, lottó).',
  requirementsEmelt:
    'A középszint anyaga, továbbá ismétléses kombináció, a binomiális együtthatók tulajdonságai, a binomiális tétel és alkalmazása.',
  lesson: kombinacioTheory,
  workedExamples: kombinacioExamples,
  practiceQuiz: { kozep: kombinacioQuizKozep, emelt: kombinacioQuizEmelt },
};
