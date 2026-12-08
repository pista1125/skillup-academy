import type { GraduationSubtopic } from '../../../types';
import { integralasTheory } from './theory';
import { integralasExamples } from './examples';
import { integralasQuizEmelt } from './quiz/emelt';

/** 10.4 Integrálszámítás (kizárólag emelt szint). */
export const integralasSubtopic: GraduationSubtopic = {
  id: 'e-integralas',
  title: 'Integrálszámítás',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'Primitív függvény, határozatlan integrál, a határozott integrál és a Newton–Leibniz-tétel, görbe alatti terület, két görbe közötti terület.',
  lesson: integralasTheory,
  workedExamples: integralasExamples,
  practiceQuiz: { emelt: integralasQuizEmelt },
};
