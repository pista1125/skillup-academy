import type { GraduationSubtopic } from '../../../types';
import { gombOsszetettTestekTheory } from './theory';
import { gombOsszetettTestekExamples } from './examples';
import { gombOsszetettTestekQuizKozep } from './quiz/kozep';
import { gombOsszetettTestekQuizEmelt } from './quiz/emelt';

/** 14.4 Gömb, összetett és hasonló testek. */
export const gombOsszetettTestekSubtopic: GraduationSubtopic = {
  id: 'e-gomb-osszetett-testek',
  title: 'Gömb, összetett és hasonló testek',
  shortTitle: 'Gömb, összetett testek',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'A gömb felszíne és térfogata, összetett testek felszíne és térfogata, hasonló testek felszínének és térfogatának aránya.',
  requirementsEmelt:
    'A középszint anyaga, továbbá testek köré írt és beírt gömbje, forgástestek.',
  lesson: gombOsszetettTestekTheory,
  workedExamples: gombOsszetettTestekExamples,
  practiceQuiz: { kozep: gombOsszetettTestekQuizKozep, emelt: gombOsszetettTestekQuizEmelt },
};
