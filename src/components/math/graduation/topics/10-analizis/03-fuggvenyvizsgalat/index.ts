import type { GraduationSubtopic } from '../../../types';
import { fuggvenyvizsgalatTheory } from './theory';
import { fuggvenyvizsgalatExamples } from './examples';
import { fuggvenyvizsgalatQuizEmelt } from './quiz/emelt';

/** 10.3 Függvényvizsgálat és szélsőérték-feladatok (CSAK EMELT SZINT). */
export const fuggvenyvizsgalatSubtopic: GraduationSubtopic = {
  id: 'e-fuggvenyvizsgalat',
  title: 'Függvényvizsgálat és szélsőérték-feladatok',
  shortTitle: 'Függvényvizsgálat, optimalizálás',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'Monotonitás és szélsőérték a derivált előjeléből, második derivált, konvexitás, inflexió; teljes függvényvizsgálat; gyakorlati szélsőérték-feladatok (doboz, kerítés, költség).',
  lesson: fuggvenyvizsgalatTheory,
  workedExamples: fuggvenyvizsgalatExamples,
  practiceQuiz: { emelt: fuggvenyvizsgalatQuizEmelt },
};
