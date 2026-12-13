import type { GraduationSubtopic } from '../../../types';
import { vektorokTheory } from './theory';
import { vektorokExamples } from './examples';
import { vektorokQuizKozep } from './quiz/kozep';
import { vektorokQuizEmelt } from './quiz/emelt';

/** 13.1 Vektorok, műveletek, skaláris szorzat. */
export const vektorokSubtopic: GraduationSubtopic = {
  id: 'e-vektorok',
  title: 'Vektorok, műveletek, skaláris szorzat',
  shortTitle: 'Vektorok',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Vektor fogalma, összeadás, kivonás, számmal szorzás, vektor koordinátái, hossza; skaláris szorzat és alkalmazása (merőlegesség, szögszámítás).',
  requirementsEmelt:
    'A középszint anyaga, továbbá vektorfelbontás, vektorok a térben, a skaláris szorzat tulajdonságai és bizonyításokban való alkalmazása.',
  lesson: vektorokTheory,
  workedExamples: vektorokExamples,
  practiceQuiz: { kozep: vektorokQuizKozep, emelt: vektorokQuizEmelt },
};
