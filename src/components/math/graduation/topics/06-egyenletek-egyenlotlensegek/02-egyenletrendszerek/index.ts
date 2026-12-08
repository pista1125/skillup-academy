import type { GraduationSubtopic } from '../../../types';
import { egyenletrendszerekTheory } from './theory';
import { egyenletrendszerekExamples } from './examples';
import { egyenletrendszerekQuizKozep } from './quiz/kozep';
import { egyenletrendszerekQuizEmelt } from './quiz/emelt';

/** 6.2 Egyenletrendszerek: lineáris egyenletrendszerek, grafikus jelentés, szöveges feladatok; emelten másodfokú és 3-ismeretlenes rendszerek. */
export const egyenletrendszerekSubtopic: GraduationSubtopic = {
  id: 'e-egyenletrendszerek',
  title: 'Egyenletrendszerek',
  requirementsKozep:
    'Kétismeretlenes lineáris egyenletrendszer megoldása behelyettesítéssel és egyenlő együtthatók módszerével, grafikus jelentése, szöveges feladatok.',
  requirementsEmelt:
    'A középszint anyaga, továbbá egyszerű másodfokú (nemlineáris) egyenletrendszerek (2024 óta csak emelt szinten), háromismeretlenes lineáris rendszerek.',
  lesson: egyenletrendszerekTheory,
  workedExamples: egyenletrendszerekExamples,
  practiceQuiz: { kozep: egyenletrendszerekQuizKozep, emelt: egyenletrendszerekQuizEmelt },
};
