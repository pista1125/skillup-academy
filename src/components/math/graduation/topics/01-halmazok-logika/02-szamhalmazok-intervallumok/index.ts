import type { GraduationSubtopic } from '../../../types';
import { szamhalmazokTheory } from './theory';
import { szamhalmazokExamples } from './examples';
import { szamhalmazokQuizKozep } from './quiz/kozep';
import { szamhalmazokQuizEmelt } from './quiz/emelt';

/** 1.2 Számhalmazok, intervallumok, számosság: ℕ⊂ℤ⊂ℚ⊂ℝ, intervallumműveletek, 2ⁿ részhalmaz; emelten bijekció, megszámlálhatóság. */
export const szamhalmazokIntervallumokSubtopic: GraduationSubtopic = {
  id: 'e-szamhalmazok-intervallumok',
  title: 'Számhalmazok, intervallumok, számosság',
  shortTitle: 'Számhalmazok, intervallumok',
  requirementsKozep:
    'A számhalmazok (ℕ, ℤ, ℚ, ℝ) kapcsolata, intervallumok jelölése és ábrázolása számegyenesen, intervallumok metszete és uniója. Véges halmaz elemszáma, n elemű halmaz részhalmazainak száma.',
  requirementsEmelt:
    'A középszint anyaga, továbbá véges és végtelen halmazok, megszámlálhatóan végtelen halmaz fogalma, a racionális számok megszámlálhatósága szemléletesen.',
  lesson: szamhalmazokTheory,
  workedExamples: szamhalmazokExamples,
  practiceQuiz: { kozep: szamhalmazokQuizKozep, emelt: szamhalmazokQuizEmelt },
};
