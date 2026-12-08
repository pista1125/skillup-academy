import type { GraduationSubtopic } from '../../../types';
import { derivalasTheory } from './theory';
import { derivalasExamples } from './examples';
import { derivalasQuizEmelt } from './quiz/emelt';

/** 10.2 A derivált és a deriválási szabályok (kizárólag emelt szint). */
export const derivalasSubtopic: GraduationSubtopic = {
  id: 'e-derivalas',
  title: 'A derivált és a deriválási szabályok',
  shortTitle: 'Deriválás',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'A differenciahányados és a derivált fogalma, az érintő egyenlete, az alapfüggvények deriváltjai, összeg, szorzat, hányados és összetett függvény deriválása.',
  lesson: derivalasTheory,
  workedExamples: derivalasExamples,
  practiceQuiz: { emelt: derivalasQuizEmelt },
};
