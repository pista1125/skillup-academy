import type { GraduationSubtopic } from '../../../types';
import { osszeszamlalasTheory } from './theory';
import { osszeszamlalasExamples } from './examples';
import { osszeszamlalasQuizKozep } from './quiz/kozep';
import { osszeszamlalasQuizEmelt } from './quiz/emelt';

/** 2.1 Összeszámlálás, szorzási szabály: felsorolás, fadiagram, szorzási és összeadási szabály, komplementer elv; emelten összetett esetszétválasztás és logikai szita. */
export const osszeszamlalasSubtopic: GraduationSubtopic = {
  id: 'e-osszeszamlalas',
  title: 'Összeszámlálás, szorzási szabály',
  shortTitle: 'Összeszámlálás',
  requirementsKozep:
    'Rendszerezett felsorolás, fadiagram, táblázat; a szorzási és az összeadási szabály; komplementer (ellentett) összeszámlálás: „összes − rossz”.',
  requirementsEmelt:
    'A középszint anyaga, összetettebb esetszétválasztással és a logikai szita alkalmazásával.',
  lesson: osszeszamlalasTheory,
  workedExamples: osszeszamlalasExamples,
  practiceQuiz: { kozep: osszeszamlalasQuizKozep, emelt: osszeszamlalasQuizEmelt },
};
