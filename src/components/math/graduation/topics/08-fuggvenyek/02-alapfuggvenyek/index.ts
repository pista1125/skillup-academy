import type { GraduationSubtopic } from '../../../types';
import { alapfuggvenyekTheory } from './theory';
import { alapfuggvenyekExamples } from './examples';
import { alapfuggvenyekQuizKozep } from './quiz/kozep';
import { alapfuggvenyekQuizEmelt } from './quiz/emelt';

/** 8.2 Alapfüggvények és grafikonjuk – középszint és emelt szint. */
export const alapfuggvenyekSubtopic: GraduationSubtopic = {
  id: 'e-alapfuggvenyek',
  title: 'Alapfüggvények és grafikonjuk',
  shortTitle: 'Alapfüggvények',
  requirementsKozep:
    'Lineáris, abszolútérték-, másodfokú, négyzetgyök-, fordított arányosság-, exponenciális és logaritmusfüggvény grafikonja és tulajdonságai; grafikonról leolvasás, egyenlet grafikus megoldása.',
  requirementsEmelt: 'A középszint anyaga, továbbá a trigonometrikus függvények és a logaritmusfüggvény részletes vizsgálata.',
  lesson: alapfuggvenyekTheory,
  workedExamples: alapfuggvenyekExamples,
  practiceQuiz: { kozep: alapfuggvenyekQuizKozep, emelt: alapfuggvenyekQuizEmelt },
};
