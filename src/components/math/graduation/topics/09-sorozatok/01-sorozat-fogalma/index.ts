import type { GraduationSubtopic } from '../../../types';
import { sorozatFogalmaTheory } from './theory';
import { sorozatFogalmaExamples } from './examples';
import { sorozatFogalmaQuizKozep } from './quiz/kozep';
import { sorozatFogalmaQuizEmelt } from './quiz/emelt';

/** 9.1 A sorozat fogalma és megadása: függvény, explicit és rekurzív képlet, monotonitás; emelten korlátosság, indukció, lineáris rekurzió. */
export const sorozatFogalmaSubtopic: GraduationSubtopic = {
  id: 'e-sorozat-fogalma',
  title: 'A sorozat fogalma és megadása',
  shortTitle: 'Sorozatok megadása',
  levels: ['kozep', 'emelt'],
  requirementsKozep: 'A sorozat mint függvény, megadás képlettel és rekurzióval, tagok kiszámítása, monotonitás egyszerű esetekben.',
  requirementsEmelt: 'A középszint anyaga, továbbá korlátosság, monotonitás bizonyítása, rekurzív sorozatok vizsgálata.',
  lesson: sorozatFogalmaTheory,
  workedExamples: sorozatFogalmaExamples,
  practiceQuiz: { kozep: sorozatFogalmaQuizKozep, emelt: sorozatFogalmaQuizEmelt },
};
