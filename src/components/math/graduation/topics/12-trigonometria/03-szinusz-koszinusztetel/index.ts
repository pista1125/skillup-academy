import type { GraduationSubtopic } from '../../../types';
import { szinuszKoszinusztetelTheory } from './theory';
import { szinuszKoszinusztetelExamples } from './examples';
import { szinuszKoszinusztetelQuizKozep } from './quiz/kozep';
import { szinuszKoszinusztetelQuizEmelt } from './quiz/emelt';

/** 12.3 Szinusztétel, koszinusztétel, a háromszög területe – közép- és emelt szintű érettségi tananyag. */
export const szinuszKoszinusztetelSubtopic: GraduationSubtopic = {
  id: 'e-szinusz-koszinusztetel',
  title: 'Szinusztétel, koszinusztétel, a háromszög területe',
  shortTitle: 'Szinusz- és koszinusztétel',
  levels: ['kozep', 'emelt'],
  requirementsKozep: 'Szinusztétel és koszinusztétel alkalmazása, a háromszög területe két oldal és a közbezárt szög szinuszával.',
  requirementsEmelt: 'A középszint anyaga, továbbá a tételek bizonyítása, a szinusztétel kétértelmű esete, összetett számítások.',
  lesson: szinuszKoszinusztetelTheory,
  workedExamples: szinuszKoszinusztetelExamples,
  practiceQuiz: { kozep: szinuszKoszinusztetelQuizKozep, emelt: szinuszKoszinusztetelQuizEmelt },
};
