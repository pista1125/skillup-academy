import type { GraduationSubtopic } from '../../../types';
import { elsofokuEgyenletekTheory } from './theory';
import { elsofokuEgyenletekExamples } from './examples';
import { elsofokuEgyenletekQuizKozep } from './quiz/kozep';
import { elsofokuEgyenletekQuizEmelt } from './quiz/emelt';

/** 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok; emelten paraméteres elsőfokú egyenletek és összetett modellezés. */
export const elsofokuEgyenletekSubtopic: GraduationSubtopic = {
  id: 'e-elsofoku-egyenletek',
  title: 'Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok',
  shortTitle: 'Elsőfokú egyenletek',
  requirementsKozep:
    'Elsőfokú egyenletek és egyenlőtlenségek megoldása mérlegelvvel, ellenőrzés; szöveges feladat lefordítása egyenletre (keverés, munka, mozgás, életkor).',
  requirementsEmelt: 'A középszint anyaga, továbbá paraméteres elsőfokú egyenletek és összetettebb modellezési feladatok.',
  lesson: elsofokuEgyenletekTheory,
  workedExamples: elsofokuEgyenletekExamples,
  practiceQuiz: { kozep: elsofokuEgyenletekQuizKozep, emelt: elsofokuEgyenletekQuizEmelt },
};
