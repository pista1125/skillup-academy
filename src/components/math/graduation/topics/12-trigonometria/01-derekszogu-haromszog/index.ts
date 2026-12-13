import type { GraduationSubtopic } from '../../../types';
import { derekszoguHaromszogTheory } from './theory';
import { derekszoguHaromszogExamples } from './examples';
import { derekszoguHaromszogQuizKozep } from './quiz/kozep';
import { derekszoguHaromszogQuizEmelt } from './quiz/emelt';

/** 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög. */
export const derekszoguHaromszogSubtopic: GraduationSubtopic = {
  id: 'e-derekszogu-haromszog',
  title: 'Hegyesszögek szögfüggvényei, derékszögű háromszög',
  shortTitle: 'Derékszögű háromszög',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Szinusz, koszinusz, tangens a derékszögű háromszögben, oldalak és szögek kiszámítása, szög meghatározása számológéppel, emelkedési és lejtési szög.',
  requirementsEmelt: 'A középszint anyaga, összetett síkbeli és térbeli alkalmazásokban.',
  lesson: derekszoguHaromszogTheory,
  workedExamples: derekszoguHaromszogExamples,
  practiceQuiz: { kozep: derekszoguHaromszogQuizKozep, emelt: derekszoguHaromszogQuizEmelt },
};
