import type { GraduationSubtopic } from '../../../types';
import { logaritmusTheory } from './theory';
import { logaritmusExamples } from './examples';
import { logaritmusQuizKozep } from './quiz/kozep';
import { logaritmusQuizEmelt } from './quiz/emelt';

/** 4.3 A logaritmus és azonosságai: definíció, értelmezési feltételek, lg/ln, azonosságok; emelten bizonyítás, alapváltás, paraméteres átalakítások. */
export const logaritmusSubtopic: GraduationSubtopic = {
  id: 'e-logaritmus',
  title: 'A logaritmus és azonosságai',
  shortTitle: 'Logaritmus',
  requirementsKozep:
    'A logaritmus fogalma (log_a b az a kitevő, amelyre a-t emelve b-t kapunk), kiszámítása számológéppel, a logaritmus azonosságai egyszerű esetekben.',
  requirementsEmelt:
    'A középszint anyaga, továbbá az azonosságok bizonyítása, áttérés más alapú logaritmusra, logaritmikus kifejezések átalakítása.',
  lesson: logaritmusTheory,
  workedExamples: logaritmusExamples,
  practiceQuiz: { kozep: logaritmusQuizKozep, emelt: logaritmusQuizEmelt },
};
