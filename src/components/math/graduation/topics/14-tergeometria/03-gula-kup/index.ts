import type { GraduationSubtopic } from '../../../types';
import { gulaKupTheory } from './theory';
import { gulaKupExamples } from './examples';
import { gulaKupQuizKozep } from './quiz/kozep';
import { gulaKupQuizEmelt } from './quiz/emelt';

/** 14.3 Gúla, kúp és csonka testek. */
export const gulaKupSubtopic: GraduationSubtopic = {
  id: 'e-gula-kup',
  title: 'Gúla, kúp és csonka testek',
  shortTitle: 'Gúla, kúp',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Gúla és kúp felszíne és térfogata, a kúp palástjának kiterítése, csonka gúla és csonka kúp.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a képletek levezetése, összetett számítások szögfüggvényekkel.',
  lesson: gulaKupTheory,
  workedExamples: gulaKupExamples,
  practiceQuiz: { kozep: gulaKupQuizKozep, emelt: gulaKupQuizEmelt },
};
