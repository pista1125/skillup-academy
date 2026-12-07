import type { GraduationSubtopic } from '../../../types';
import { hatvanyozasTheory } from './theory';
import { hatvanyozasExamples } from './examples';
import { hatvanyozasQuizKozep } from './quiz/kozep';
import { hatvanyozasQuizEmelt } from './quiz/emelt';

/** 4.1 Hatványozás és azonosságai: egész és racionális kitevő, azonosságok; emelten permanencia-elv, bizonyítások, irracionális kitevő. */
export const hatvanyozasSubtopic: GraduationSubtopic = {
  id: 'e-hatvanyozas',
  title: 'Hatványozás és azonosságai',
  shortTitle: 'Hatványozás',
  requirementsKozep:
    'Pozitív egész, nulla, negatív egész és racionális kitevőjű hatvány; a hatványozás azonosságai és alkalmazásuk kifejezések egyszerűsítésében.',
  requirementsEmelt:
    'A középszint anyaga, továbbá az azonosságok bizonyítása, a fogalom kiterjesztésének indoklása (permanencia-elv), irracionális kitevő szemléletesen.',
  lesson: hatvanyozasTheory,
  workedExamples: hatvanyozasExamples,
  practiceQuiz: { kozep: hatvanyozasQuizKozep, emelt: hatvanyozasQuizEmelt },
};
