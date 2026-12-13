import type { GraduationSubtopic } from '../../../types';
import { klasszikusValoszinusegTheory } from './theory';
import { klasszikusValoszinusegExamples } from './examples';
import { klasszikusValoszinusegQuizKozep } from './quiz/kozep';
import { klasszikusValoszinusegQuizEmelt } from './quiz/emelt';

/** 16.1 Klasszikus valószínűség. */
export const klasszikusValoszinusegSubtopic: GraduationSubtopic = {
  id: 'e-klasszikus-valoszinuseg',
  title: 'Klasszikus valószínűség',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Véletlen esemény, eseménytér, relatív gyakoriság; a klasszikus valószínűségi modell (kedvező / összes) kombinatorikai összeszámlálással.',
  requirementsEmelt:
    'A középszint anyaga, továbbá elemi események és a valószínűség axiómái, összetett kombinatorikus modellek.',
  lesson: klasszikusValoszinusegTheory,
  workedExamples: klasszikusValoszinusegExamples,
  practiceQuiz: { kozep: klasszikusValoszinusegQuizKozep, emelt: klasszikusValoszinusegQuizEmelt },
};
