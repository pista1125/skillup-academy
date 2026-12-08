import type { GraduationSubtopic } from '../../../types';
import { fuggvenyFogalmaTheory } from './theory';
import { fuggvenyFogalmaExamples } from './examples';
import { fuggvenyFogalmaQuizKozep } from './quiz/kozep';
import { fuggvenyFogalmaQuizEmelt } from './quiz/emelt';

/** 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet. */
export const fuggvenyFogalmaSubtopic: GraduationSubtopic = {
  id: 'e-fuggveny-fogalma',
  title: 'A függvény fogalma, értelmezési tartomány, értékkészlet',
  shortTitle: 'A függvény fogalma',
  requirementsKozep:
    'Függvény mint hozzárendelés, értelmezési tartomány, értékkészlet, helyettesítési érték; függvény megadása képlettel, táblázattal, grafikonnal.',
  requirementsEmelt: 'A középszint anyaga, továbbá a legbővebb értelmezési tartomány meghatározása összetett képletekhez.',
  lesson: fuggvenyFogalmaTheory,
  workedExamples: fuggvenyFogalmaExamples,
  practiceQuiz: { kozep: fuggvenyFogalmaQuizKozep, emelt: fuggvenyFogalmaQuizEmelt },
};
