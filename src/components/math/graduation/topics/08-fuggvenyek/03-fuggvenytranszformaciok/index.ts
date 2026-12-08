import type { GraduationSubtopic } from '../../../types';
import { fuggvenytranszformaciokTheory } from './theory';
import { fuggvenytranszformaciokExamples } from './examples';
import { fuggvenytranszformaciokQuizKozep } from './quiz/kozep';
import { fuggvenytranszformaciokQuizEmelt } from './quiz/emelt';

/** 8.3 Függvénytranszformációk – középszint és emelt szint. */
export const fuggvenytranszformaciokSubtopic: GraduationSubtopic = {
  id: 'e-fuggvenytranszformaciok',
  title: 'Függvénytranszformációk',
  requirementsKozep: 'f(x) + c, f(x + c), c·f(x) transzformációk, a hozzárendelési szabály és a grafikon összekapcsolása.',
  requirementsEmelt: 'A középszint anyaga, továbbá f(c·x), −f(x), f(−x), |f(x)| és több transzformáció egymás után.',
  lesson: fuggvenytranszformaciokTheory,
  workedExamples: fuggvenytranszformaciokExamples,
  practiceQuiz: { kozep: fuggvenytranszformaciokQuizKozep, emelt: fuggvenytranszformaciokQuizEmelt },
};
