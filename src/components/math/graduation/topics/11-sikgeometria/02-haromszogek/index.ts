import type { GraduationSubtopic } from '../../../types';
import { haromszogekTheory } from './theory';
import { haromszogekExamples } from './examples';
import { haromszogekQuizKozep } from './quiz/kozep';
import { haromszogekQuizEmelt } from './quiz/emelt';

/** 11.2 Háromszögek, Pitagorasz-tétel. */
export const haromszogekSubtopic: GraduationSubtopic = {
  id: 'e-haromszogek',
  title: 'Háromszögek, Pitagorasz-tétel',
  shortTitle: 'Háromszögek',
  requirementsKozep:
    'Belső és külső szögek, háromszög-egyenlőtlenség, nevezetes vonalak és pontok (magasság, súlyvonal, oldalfelező merőleges, szögfelező), beírt és köré írt kör, Pitagorasz-tétel és megfordítása.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a nevezetes pontokra vonatkozó tételek bizonyítása, szögfelezőtétel, Pitagorasz-tétel bizonyítása.',
  lesson: haromszogekTheory,
  workedExamples: haromszogekExamples,
  practiceQuiz: { kozep: haromszogekQuizKozep, emelt: haromszogekQuizEmelt },
};
