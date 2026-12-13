import type { GraduationSubtopic } from '../../../types';
import { korEgyenleteTheory } from './theory';
import { korEgyenleteExamples } from './examples';
import { korEgyenleteQuizKozep } from './quiz/kozep';
import { korEgyenleteQuizEmelt } from './quiz/emelt';

/** 13.4 A kör egyenlete, kör és egyenes. */
export const korEgyenleteSubtopic: GraduationSubtopic = {
  id: 'e-kor-egyenlete',
  title: 'A kör egyenlete, kör és egyenes',
  shortTitle: 'A kör egyenlete',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'A kör egyenlete adott középponttal és sugárral, középpont és sugár leolvasása (teljes négyzetté alakítással), kör és egyenes metszéspontjai.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a kör érintőjének egyenlete adott pontban, két kör kölcsönös helyzete.',
  lesson: korEgyenleteTheory,
  workedExamples: korEgyenleteExamples,
  practiceQuiz: { kozep: korEgyenleteQuizKozep, emelt: korEgyenleteQuizEmelt },
};
