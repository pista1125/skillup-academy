import type { GraduationSubtopic } from '../../../types';
import { aranyossagTheory } from './theory';
import { aranyossagExamples } from './examples';
import { aranyossagQuizKozep } from './quiz/kozep';
import { aranyossagQuizEmelt } from './quiz/emelt';

/** 7.1 Egyenes és fordított arányosság, arányos osztás – középszint és emelt szint. */
export const aranyossagSubtopic: GraduationSubtopic = {
  id: 'e-aranyossag',
  title: 'Egyenes és fordított arányosság, arányos osztás',
  shortTitle: 'Arányosság',
  requirementsKozep:
    'Egyenes és fordított arányosság felismerése és alkalmazása, arány, arányos osztás, méretarány gyakorlati feladatokban.',
  requirementsEmelt: 'A középszint anyaga, összetettebb, több lépéses modellezési feladatokban.',
  lesson: aranyossagTheory,
  workedExamples: aranyossagExamples,
  practiceQuiz: { kozep: aranyossagQuizKozep, emelt: aranyossagQuizEmelt },
};
