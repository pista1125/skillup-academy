import type { GraduationSubtopic } from '../../../types';
import { keruletTeruletTheory } from './theory';
import { keruletTeruletExamples } from './examples';
import { keruletTeruletQuizKozep } from './quiz/kozep';
import { keruletTeruletQuizEmelt } from './quiz/emelt';

/** 11.7 Síkidomok kerülete és területe: háromszögek, négyszögek, szabályos sokszögek, kör és részei, összetett síkidomok; emelten levezetések és területarányok. */
export const keruletTeruletSubtopic: GraduationSubtopic = {
  id: 'e-kerulet-terulet',
  title: 'Síkidomok kerülete és területe',
  shortTitle: 'Kerület, terület',
  requirementsKozep:
    'Háromszög, négyszögek, szabályos sokszögek, kör, körcikk és körgyűrű kerülete és területe; összetett síkidomok felbontással.',
  requirementsEmelt: 'A középszint anyaga, továbbá a területképletek levezetése, területarányok összetett feladatokban.',
  lesson: keruletTeruletTheory,
  workedExamples: keruletTeruletExamples,
  practiceQuiz: { kozep: keruletTeruletQuizKozep, emelt: keruletTeruletQuizEmelt },
};
