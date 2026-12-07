import type { GraduationSubtopic } from '../../../types';
import { bizonyitasTheory } from './theory';
import { bizonyitasExamples } from './examples';
import { bizonyitasQuizKozep } from './quiz/kozep';
import { bizonyitasQuizEmelt } from './quiz/emelt';

/** 1.4 Tételek és bizonyítási módszerek: axióma, definíció, tétel, példa/ellenpélda, direkt/indirekt bizonyítás, skatulyaelv, teljes indukció. */
export const bizonyitasSubtopic: GraduationSubtopic = {
  id: 'e-bizonyitas',
  title: 'Tételek és bizonyítási módszerek',
  shortTitle: 'Bizonyítási módszerek',
  requirementsKozep:
    'Definíció, tétel, bizonyítás szerepe; egyszerű tételek bizonyításának követése és leírása (2024 óta középszinten is), példa és ellenpélda használata.',
  requirementsEmelt:
    'A középszint anyaga, továbbá direkt és indirekt bizonyítás, skatulyaelv, teljes indukció; a szóbeli vizsga bizonyításai.',
  lesson: bizonyitasTheory,
  workedExamples: bizonyitasExamples,
  practiceQuiz: { kozep: bizonyitasQuizKozep, emelt: bizonyitasQuizEmelt },
};
