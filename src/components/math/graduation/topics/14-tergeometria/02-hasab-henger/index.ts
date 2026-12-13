import type { GraduationSubtopic } from '../../../types';
import { hasabHengerTheory } from './theory';
import { hasabHengerExamples } from './examples';
import { hasabHengerQuizKozep } from './quiz/kozep';
import { hasabHengerQuizEmelt } from './quiz/emelt';

/** 14.2 Hasáb és henger. */
export const hasabHengerSubtopic: GraduationSubtopic = {
  id: 'e-hasab-henger',
  title: 'Hasáb és henger',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Hasáb (kocka, téglatest) és henger felszíne és térfogata, hálója, gyakorlati feladatok (térfogat–tömeg, űrtartalom).',
  requirementsEmelt:
    'A középszint anyaga, összetett testekben és szélsőérték-feladatokban.',
  lesson: hasabHengerTheory,
  workedExamples: hasabHengerExamples,
  practiceQuiz: { kozep: hasabHengerQuizKozep, emelt: hasabHengerQuizEmelt },
};
