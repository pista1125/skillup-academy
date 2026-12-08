import type { GraduationSubtopic } from '../../../types';
import { hatarertekTheory } from './theory';
import { hatarertekExamples } from './examples';
import { hatarertekQuizEmelt } from './quiz/emelt';

/** 10.1 Függvény határértéke, folytonosság – csak emelt szint. */
export const hatarertekFolytonossagSubtopic: GraduationSubtopic = {
  id: 'e-hatarertek-folytonossag',
  title: 'Függvény határértéke, folytonosság',
  shortTitle: 'Határérték, folytonosság',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt: 'Függvény határértéke véges helyen és a végtelenben, folytonosság, nevezetes határértékek szemléletesen.',
  lesson: hatarertekTheory,
  workedExamples: hatarertekExamples,
  practiceQuiz: { emelt: hatarertekQuizEmelt },
};
