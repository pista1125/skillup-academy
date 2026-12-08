import type { GraduationSubtopic } from '../../../types';
import { korTheory } from './theory';
import { korExamples } from './examples';
import { korQuizKozep } from './quiz/kozep';
import { korQuizEmelt } from './quiz/emelt';

/** 11.4 A kör: kör részei, érintő, Thalész-tétel, középponti és kerületi szög (+ bizonyítás), látószögkörív, körív, körcikk, körszelet, körgyűrű. */
export const korSubtopic: GraduationSubtopic = {
  id: 'e-kor',
  title: 'Kör: Thalész-tétel, kerületi szög, körcikk',
  shortTitle: 'A kör',
  requirementsKozep:
    'Kör részei, érintő, Thalész-tétel, középponti és kerületi szög, körív hossza, körcikk és körgyűrű területe.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a kerületi és középponti szögek tétele bizonyítással, látószögkörív.',
  lesson: korTheory,
  workedExamples: korExamples,
  practiceQuiz: { kozep: korQuizKozep, emelt: korQuizEmelt },
};
