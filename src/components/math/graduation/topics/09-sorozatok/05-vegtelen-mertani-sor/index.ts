import type { GraduationSubtopic } from '../../../types';
import { vegtelenMertaniSorTheory } from './theory';
import { vegtelenMertaniSorExamples } from './examples';
import { vegtelenMertaniSorQuizEmelt } from './quiz/emelt';

/** 9.5 Sorozat határértéke, végtelen mértani sor (kizárólag emelt szint). */
export const vegtelenMertaniSorSubtopic: GraduationSubtopic = {
  id: 'e-vegtelen-mertani-sor',
  title: 'Sorozat határértéke, végtelen mértani sor',
  shortTitle: 'Határérték, végtelen sor',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'Konvergens és divergens sorozat, határérték szemléletesen és definícióval, a végtelen mértani sor összege, alkalmazás (szakaszos tizedes tört, geometriai feladatok).',
  lesson: vegtelenMertaniSorTheory,
  workedExamples: vegtelenMertaniSorExamples,
  practiceQuiz: { emelt: vegtelenMertaniSorQuizEmelt },
};
