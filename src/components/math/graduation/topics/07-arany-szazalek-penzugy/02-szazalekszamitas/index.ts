import type { GraduationSubtopic } from '../../../types';
import { szazalekszamitasTheory } from './theory';
import { szazalekszamitasExamples } from './examples';
import { szazalekszamitasQuizKozep } from './quiz/kozep';
import { szazalekszamitasQuizEmelt } from './quiz/emelt';

/** 7.2 Százalékszámítás – alapok, százalékszorzók, ÁFA, százalékpont; emelten árrés, haszonkulcs, infláció, reálbér, összetett gazdasági modellek. */
export const szazalekszamitasSubtopic: GraduationSubtopic = {
  id: 'e-szazalekszamitas',
  title: 'Százalékszámítás',
  requirementsKozep:
    'Alap, százalékláb, százalékérték; százalékos növekedés és csökkenés, egymás utáni változások, százalékpont, ÁFA, árengedmény.',
  requirementsEmelt: 'A középszint anyaga, összetett gazdasági szövegkörnyezetben.',
  lesson: szazalekszamitasTheory,
  workedExamples: szazalekszamitasExamples,
  practiceQuiz: { kozep: szazalekszamitasQuizKozep, emelt: szazalekszamitasQuizEmelt },
};
