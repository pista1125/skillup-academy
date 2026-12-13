import type { GraduationSubtopic } from '../../../types';
import { trigFuggvenyekEgyenletekTheory } from './theory';
import { trigFuggvenyekEgyenletekExamples } from './examples';
import { trigFuggvenyekEgyenletekQuizKozep } from './quiz/kozep';
import { trigFuggvenyekEgyenletekQuizEmelt } from './quiz/emelt';

/** 12.4 Trigonometrikus függvények és egyenletek – középszint és emelt szint. */
export const trigFuggvenyekEgyenletekSubtopic: GraduationSubtopic = {
  id: 'e-trig-fuggvenyek-egyenletek',
  title: 'Trigonometrikus függvények és egyenletek',
  shortTitle: 'Trigonometrikus egyenletek',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'A sin x, cos x függvény grafikonja; sin x = a, cos x = a típusú egyszerű egyenletek megoldása adott intervallumon.',
  requirementsEmelt:
    'A középszint anyaga, továbbá tg x, transzformált trigonometrikus függvények, összetett trigonometrikus egyenletek és egyenlőtlenségek.',
  lesson: trigFuggvenyekEgyenletekTheory,
  workedExamples: trigFuggvenyekEgyenletekExamples,
  practiceQuiz: {
    kozep: trigFuggvenyekEgyenletekQuizKozep,
    emelt: trigFuggvenyekEgyenletekQuizEmelt,
  },
};
