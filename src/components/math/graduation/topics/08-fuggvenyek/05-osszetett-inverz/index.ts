import type { GraduationSubtopic } from '../../../types';
import { osszetettInverzTheory } from './theory';
import { osszetettInverzExamples } from './examples';
import { osszetettInverzQuizEmelt } from './quiz/emelt';

/** 8.5 Összetett és inverz függvény (2024 óta kizárólag emelt szint). */
export const osszetettInverzSubtopic: GraduationSubtopic = {
  id: 'e-osszetett-inverz',
  title: 'Összetett és inverz függvény',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'Függvények kompozíciója, az inverz függvény fogalma, létezésének feltétele, grafikonja (tükrözés az y = x egyenesre); 2024 óta csak emelt szinten.',
  lesson: osszetettInverzTheory,
  workedExamples: osszetettInverzExamples,
  practiceQuiz: { emelt: osszetettInverzQuizEmelt },
};
