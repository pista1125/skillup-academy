import type { GraduationSubtopic } from '../../../types';
import { esemenyekTheory } from './theory';
import { esemenyekExamples } from './examples';
import { esemenyekQuizKozep } from './quiz/kozep';
import { esemenyekQuizEmelt } from './quiz/emelt';

/** 16.2 Események, komplementer, függetlenség. */
export const esemenyekSubtopic: GraduationSubtopic = {
  id: 'e-esemenyek',
  title: 'Események, komplementer, függetlenség',
  shortTitle: 'Események',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Ellentett (komplementer) esemény, „legalább egy” típusú feladatok, egymást kizáró események, független események valószínűségének szorzata egyszerű esetekben.',
  requirementsEmelt:
    'A középszint anyaga, továbbá események összege és szorzata, feltételes valószínűség definíciója és alkalmazása.',
  lesson: esemenyekTheory,
  workedExamples: esemenyekExamples,
  practiceQuiz: { kozep: esemenyekQuizKozep, emelt: esemenyekQuizEmelt },
};
