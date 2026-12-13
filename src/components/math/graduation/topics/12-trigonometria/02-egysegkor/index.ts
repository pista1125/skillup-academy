import type { GraduationSubtopic } from '../../../types';
import { egysegkorTheory } from './theory';
import { egysegkorExamples } from './examples';
import { egysegkorQuizKozep } from './quiz/kozep';
import { egysegkorQuizEmelt } from './quiz/emelt';

/** 12.2 A szögfüggvények általánosítása, egységkör: forgásszög, ívmérték, egységkör, előjelek, alapösszefüggés, redukció, periodicitás. */
export const egysegkorSubtopic: GraduationSubtopic = {
  id: 'e-egysegkor',
  title: 'A szögfüggvények általánosítása, egységkör',
  shortTitle: 'Egységkör',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Szögfüggvények tetszőleges szögre az egységkörön, ívmérték, sin²α + cos²α = 1, a szögfüggvények közötti egyszerű összefüggések.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a szögfüggvények előjele és periodicitása alapján összetett átalakítások.',
  lesson: egysegkorTheory,
  workedExamples: egysegkorExamples,
  practiceQuiz: { kozep: egysegkorQuizKozep, emelt: egysegkorQuizEmelt },
};
