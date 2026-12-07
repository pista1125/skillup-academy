import type { GraduationSubtopic } from '../../../types';
import { permutacioVariacioTheory } from './theory';
import { permutacioVariacioExamples } from './examples';
import { permutacioVariacioQuizKozep } from './quiz/kozep';
import { permutacioVariacioQuizEmelt } from './quiz/emelt';

/** 2.2 Permutáció és variáció: ismétlés nélküli és ismétléses permutáció, variáció; emelten indoklás, szomszédosság, körben ülés. */
export const permutacioVariacioSubtopic: GraduationSubtopic = {
  id: 'e-permutacio-variacio',
  title: 'Permutáció és variáció',
  requirementsKozep:
    'Sorba rendezések ismétlés nélkül és ismétléssel (n!, ismétléses permutáció), kiválasztás sorrenddel (variáció, ismétléses variáció) gyakorlati helyzetekben.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a képletek indoklása, feltételes sorbarendezések (szomszédos, nem szomszédos elemek, körben ülés).',
  lesson: permutacioVariacioTheory,
  workedExamples: permutacioVariacioExamples,
  practiceQuiz: { kozep: permutacioVariacioQuizKozep, emelt: permutacioVariacioQuizEmelt },
};
