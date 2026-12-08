import type { GraduationSubtopic } from '../../../types';
import { masodfokuEgyenletTheory } from './theory';
import { masodfokuEgyenletExamples } from './examples';
import { masodfokuEgyenletQuizKozep } from './quiz/kozep';
import { masodfokuEgyenletQuizEmelt } from './quiz/emelt';

/** 6.3 Másodfokú egyenlet, Viète-formulák: megoldóképlet, diszkrimináns, gyöktényezős alak, Viète-formulák, szöveges feladatok; emelten levezetés, visszavezethető és paraméteres egyenletek. */
export const masodfokuEgyenletSubtopic: GraduationSubtopic = {
  id: 'e-masodfoku-egyenlet',
  title: 'Másodfokú egyenlet, Viète-formulák',
  shortTitle: 'Másodfokú egyenlet',
  requirementsKozep:
    'A másodfokú egyenlet megoldóképlete, a diszkrimináns és a megoldások száma, gyöktényezős alak, a gyökök és együtthatók közötti összefüggések (Viète-formulák), szöveges feladatok.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a megoldóképlet levezetése, másodfokúra visszavezethető egyenletek, paraméteres másodfokú egyenletek.',
  lesson: masodfokuEgyenletTheory,
  workedExamples: masodfokuEgyenletExamples,
  practiceQuiz: { kozep: masodfokuEgyenletQuizKozep, emelt: masodfokuEgyenletQuizEmelt },
};
