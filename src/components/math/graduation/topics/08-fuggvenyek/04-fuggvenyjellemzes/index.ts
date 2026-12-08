import type { GraduationSubtopic } from '../../../types';
import { fuggvenyjellemzesTheory } from './theory';
import { fuggvenyjellemzesExamples } from './examples';
import { fuggvenyjellemzesQuizKozep } from './quiz/kozep';
import { fuggvenyjellemzesQuizEmelt } from './quiz/emelt';

/** 8.4 Függvények jellemzése – középszint és emelt szint. */
export const fuggvenyjellemzesSubtopic: GraduationSubtopic = {
  id: 'e-fuggvenyjellemzes',
  title: 'Függvények jellemzése',
  shortTitle: 'Függvényjellemzés',
  requirementsKozep:
    'Zérushely, monotonitás, szélsőérték (helye és értéke) leolvasása grafikonról és meghatározása alapfüggvényeknél.',
  requirementsEmelt:
    'A középszint anyaga, továbbá paritás, periodicitás, korlátosság, konvexitás; jellemzés indoklással.',
  lesson: fuggvenyjellemzesTheory,
  workedExamples: fuggvenyjellemzesExamples,
  practiceQuiz: { kozep: fuggvenyjellemzesQuizKozep, emelt: fuggvenyjellemzesQuizEmelt },
};
