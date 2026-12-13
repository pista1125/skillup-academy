import type { GraduationSubtopic } from '../../../types';
import { pontokTavolsagTheory } from './theory';
import { pontokTavolsagExamples } from './examples';
import { pontokTavolsagQuizKozep } from './quiz/kozep';
import { pontokTavolsagQuizEmelt } from './quiz/emelt';

/** 13.2 Pontok, felezőpont, osztópont, távolság. */
export const pontokTavolsagSubtopic: GraduationSubtopic = {
  id: 'e-pontok-tavolsag',
  title: 'Pontok, felezőpont, osztópont, távolság',
  shortTitle: 'Pontok, távolság',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Két pont távolsága, szakasz felezőpontja és harmadolópontja, a háromszög súlypontjának koordinátái.',
  requirementsEmelt:
    'A középszint anyaga, továbbá szakasz adott arányú osztópontja, pont és egyenes távolsága.',
  lesson: pontokTavolsagTheory,
  workedExamples: pontokTavolsagExamples,
  practiceQuiz: { kozep: pontokTavolsagQuizKozep, emelt: pontokTavolsagQuizEmelt },
};
