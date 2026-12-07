import type { GraduationSubtopic } from '../../../types';
import { gyokokTheory } from './theory';
import { gyokokExamples } from './examples';
import { gyokokQuizKozep } from './quiz/kozep';
import { gyokokQuizEmelt } from './quiz/emelt';

/** 4.2 Négyzetgyök és n-edik gyök: fogalom, azonosságok, kiemelés/bevitel, gyöktelenítés; emelten konjugált, bizonyítások, összetett gyökös kifejezések. */
export const gyokokSubtopic: GraduationSubtopic = {
  id: 'e-gyokok',
  title: 'Négyzetgyök és n-edik gyök',
  shortTitle: 'Gyökök',
  requirementsKozep:
    'A négyzetgyök és az n-edik gyök fogalma, a gyökvonás azonosságai, bevitel és kiemelés a gyökjel alól, a nevező gyöktelenítése egyszerű esetekben.',
  requirementsEmelt:
    'A középszint anyaga, továbbá összetettebb gyökös kifejezések, gyöktelenítés konjugálttal, az azonosságok bizonyítása.',
  lesson: gyokokTheory,
  workedExamples: gyokokExamples,
  practiceQuiz: { kozep: gyokokQuizKozep, emelt: gyokokQuizEmelt },
};
