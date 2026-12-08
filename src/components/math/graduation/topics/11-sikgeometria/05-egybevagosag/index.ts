import type { GraduationSubtopic } from '../../../types';
import { egybevagosagTheory } from './theory';
import { egybevagosagExamples } from './examples';
import { egybevagosagQuizKozep } from './quiz/kozep';
import { egybevagosagQuizEmelt } from './quiz/emelt';

/** 11.5 Egybevágósági transzformációk, szimmetria: tükrözések, eltolás, elforgatás, szimmetrikus alakzatok, egybevágóság alapesetei, transzformációk kompozíciója és bizonyítások. */
export const egybevagosagSubtopic: GraduationSubtopic = {
  id: 'e-egybevagosag',
  title: 'Egybevágósági transzformációk, szimmetria',
  shortTitle: 'Egybevágóság',
  requirementsKozep:
    'Tengelyes és középpontos tükrözés, eltolás, elforgatás és tulajdonságaik; tengelyesen és középpontosan szimmetrikus alakzatok; a háromszögek egybevágóságának alapesetei.',
  requirementsEmelt:
    'A középszint anyaga, továbbá transzformációk egymás után, egybevágóság alkalmazása bizonyításokban.',
  lesson: egybevagosagTheory,
  workedExamples: egybevagosagExamples,
  practiceQuiz: { kozep: egybevagosagQuizKozep, emelt: egybevagosagQuizEmelt },
};
