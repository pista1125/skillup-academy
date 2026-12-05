import type { GraduationSubtopic } from '../../../types';
import { mertaniTheory } from './theory';
import { mertaniExamples } from './examples';
import { mertaniQuizKozep } from './quiz/kozep';
import { mertaniQuizEmelt } from './quiz/emelt';

/** 9.3 Mértani sorozat: hányados, n-edik tag, összegképlet, százalékos változás; emelten bizonyítás, monotonitás, rendszeres befizetés, paraméter. */
export const mertaniSorozatSubtopic: GraduationSubtopic = {
  id: 'e-mertani-sorozat',
  title: 'Mértani sorozat',
  requirementsKozep: 'Hányados, az n-edik tag és az első n tag összegének képlete, alkalmazásuk (növekedés, csökkenés).',
  requirementsEmelt: 'A középszint anyaga, továbbá a képletek bizonyítása, összetettebb feladatok.',
  lesson: mertaniTheory,
  workedExamples: mertaniExamples,
  practiceQuiz: { kozep: mertaniQuizKozep, emelt: mertaniQuizEmelt },
};
