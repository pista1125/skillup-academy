import type { GraduationSubtopic } from '../../../types';
import { terelemekTheory } from './theory';
import { terelemekExamples } from './examples';
import { terelemekQuizKozep } from './quiz/kozep';
import { terelemekQuizEmelt } from './quiz/emelt';

/** 14.1 Térelemek, szögek és távolságok a térben. */
export const terelemekSubtopic: GraduationSubtopic = {
  id: 'e-terelemek',
  title: 'Térelemek, szögek és távolságok a térben',
  shortTitle: 'Térelemek',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Egyenesek és síkok kölcsönös helyzete, kitérő egyenesek, egyenes és sík hajlásszöge, testátló és lapátló kiszámítása.',
  requirementsEmelt:
    'A középszint anyaga, továbbá két sík hajlásszöge, kitérő egyenesek távolsága egyszerű esetekben.',
  lesson: terelemekTheory,
  workedExamples: terelemekExamples,
  practiceQuiz: { kozep: terelemekQuizKozep, emelt: terelemekQuizEmelt },
};
