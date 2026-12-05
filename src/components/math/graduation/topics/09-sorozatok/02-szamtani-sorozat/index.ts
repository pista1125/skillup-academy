import type { GraduationSubtopic } from '../../../types';
import { szamtaniTheory } from './theory';
import { szamtaniExamples } from './examples';
import { szamtaniQuizKozep } from './quiz/kozep';
import { szamtaniQuizEmelt } from './quiz/emelt';

/** 9.2 Számtani sorozat: differencia, n-edik tag, összegképlet; emelten bizonyítás, Sₙ másodfokú függvényként, paraméter. */
export const szamtaniSorozatSubtopic: GraduationSubtopic = {
  id: 'e-szamtani-sorozat',
  title: 'Számtani sorozat',
  requirementsKozep: 'Differencia, az n-edik tag és az első n tag összegének képlete, alkalmazásuk szöveges feladatokban.',
  requirementsEmelt: 'A középszint anyaga, továbbá a képletek bizonyítása, összetettebb feladatok paraméterekkel.',
  lesson: szamtaniTheory,
  workedExamples: szamtaniExamples,
  practiceQuiz: { kozep: szamtaniQuizKozep, emelt: szamtaniQuizEmelt },
};
