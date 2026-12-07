import type { GraduationSubtopic } from '../../../types';
import { algebraiTortekTheory } from './theory';
import { algebraiTortekExamples } from './examples';
import { algebraiTortekQuizKozep } from './quiz/kozep';
import { algebraiTortekQuizEmelt } from './quiz/emelt';

/** 5.3 Algebrai törtek: értelmezési tartomány, egyszerűsítés szorzattá alakítással; emelten műveletek, közös nevező, emeletes törtek. */
export const algebraiTortekSubtopic: GraduationSubtopic = {
  id: 'e-algebrai-tortek',
  title: 'Algebrai törtek',
  requirementsKozep: 'Algebrai tört egyszerűsítése szorzattá alakítással, az értelmezési tartomány megadása (a nevező nem lehet 0).',
  requirementsEmelt: 'A középszint anyaga, továbbá műveletek algebrai törtekkel (közös nevező), összetett törtes kifejezések egyszerűsítése.',
  lesson: algebraiTortekTheory,
  workedExamples: algebraiTortekExamples,
  practiceQuiz: { kozep: algebraiTortekQuizKozep, emelt: algebraiTortekQuizEmelt },
};
