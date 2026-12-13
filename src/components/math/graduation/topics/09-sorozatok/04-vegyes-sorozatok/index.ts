import type { GraduationSubtopic } from '../../../types';
import { vegyesTheory } from './theory';
import { vegyesExamples } from './examples';
import { vegyesQuizKozep } from './quiz/kozep';
import { vegyesQuizEmelt } from './quiz/emelt';

/** 9.4 Számtani és mértani sorozat együtt (vegyes sorozatfeladatok): közös tulajdonságok, egyenletrendszerek, módosított és kiemelt tagok, logaritmusos kapcsolat. */
export const vegyesSorozatokSubtopic: GraduationSubtopic = {
  id: 'e-vegyes-sorozatok',
  title: 'Számtani és mértani sorozat együtt',
  shortTitle: 'Vegyes sorozatfeladatok',
  levels: ['kozep', 'emelt'],
  requirementsKozep: 'Feladatok, amelyekben ugyanazok a számok számtani és mértani sorozatot is alkotnak; egyenletrendszer a tagokra.',
  requirementsEmelt: 'A középszint anyaga, nehezebb, több feltételes feladatokban.',
  lesson: vegyesTheory,
  workedExamples: vegyesExamples,
  practiceQuiz: { kozep: vegyesQuizKozep, emelt: vegyesQuizEmelt },
};
