import type { GraduationSubtopic } from '../../../types';
import { egyenesEgyenleteTheory } from './theory';
import { egyenesEgyenleteExamples } from './examples';
import { egyenesEgyenleteQuizKozep } from './quiz/kozep';
import { egyenesEgyenleteQuizEmelt } from './quiz/emelt';

/** 13.3 Az egyenes egyenlete. */
export const egyenesEgyenleteSubtopic: GraduationSubtopic = {
  id: 'e-egyenes-egyenlete',
  title: 'Az egyenes egyenlete',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Irányvektor, normálvektor, meredekség; az egyenes egyenlete különböző adatokból, párhuzamos és merőleges egyenesek, két egyenes metszéspontja.',
  requirementsEmelt:
    'A középszint anyaga, továbbá két egyenes hajlásszöge, ponthalmazok egyenlete, összetettebb feladatok.',
  lesson: egyenesEgyenleteTheory,
  workedExamples: egyenesEgyenleteExamples,
  practiceQuiz: { kozep: egyenesEgyenleteQuizKozep, emelt: egyenesEgyenleteQuizEmelt },
};
