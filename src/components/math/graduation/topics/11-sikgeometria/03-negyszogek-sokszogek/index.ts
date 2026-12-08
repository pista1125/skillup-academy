import type { GraduationSubtopic } from '../../../types';
import { negyszogekSokszogekTheory } from './theory';
import { negyszogekSokszogekExamples } from './examples';
import { negyszogekSokszogekQuizKozep } from './quiz/kozep';
import { negyszogekSokszogekQuizEmelt } from './quiz/emelt';

/** 11.3 Négyszögek és sokszögek: speciális négyszögek, konvex és szabályos sokszögek; emelten húr- és érintőnégyszög tétele. */
export const negyszogekSokszogekSubtopic: GraduationSubtopic = {
  id: 'e-negyszogek-sokszogek',
  title: 'Négyszögek és sokszögek',
  shortTitle: 'Négyszögek, sokszögek',
  requirementsKozep:
    'Speciális négyszögek (trapéz, paralelogramma, deltoid, rombusz, téglalap, négyzet) tulajdonságai, sokszögek belső szögeinek összege, átlók száma, szabályos sokszögek.',
  requirementsEmelt: 'A középszint anyaga, továbbá húrnégyszög és érintőnégyszög tétele, bizonyításokkal.',
  lesson: negyszogekSokszogekTheory,
  workedExamples: negyszogekSokszogekExamples,
  practiceQuiz: { kozep: negyszogekSokszogekQuizKozep, emelt: negyszogekSokszogekQuizEmelt },
};
