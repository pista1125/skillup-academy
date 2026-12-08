import type { GraduationSubtopic } from '../../../types';
import { hasonlosagTheory } from './theory';
import { hasonlosagExamples } from './examples';
import { hasonlosagQuizKozep } from './quiz/kozep';
import { hasonlosagQuizEmelt } from './quiz/emelt';

/** 11.6 Hasonlóság, magasság- és befogótétel. */
export const hasonlosagSubtopic: GraduationSubtopic = {
  id: 'e-hasonlosag',
  title: 'Hasonlóság, magasság- és befogótétel',
  shortTitle: 'Hasonlóság',
  requirementsKozep:
    'Középpontos hasonlóság, hasonló háromszögek alapesetei, párhuzamos szelők tétele, hasonló alakzatok kerületének és területének aránya, magasságtétel és befogótétel.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a hasonlósági transzformáció definíciója, szakasz adott arányú felosztása, tételek bizonyítása.',
  lesson: hasonlosagTheory,
  workedExamples: hasonlosagExamples,
  practiceQuiz: { kozep: hasonlosagQuizKozep, emelt: hasonlosagQuizEmelt },
};
