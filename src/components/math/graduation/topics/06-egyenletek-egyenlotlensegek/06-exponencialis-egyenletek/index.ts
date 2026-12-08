import type { GraduationSubtopic } from '../../../types';
import { exponencialisEgyenletekTheory } from './theory';
import { exponencialisEgyenletekExamples } from './examples';
import { exponencialisEgyenletekQuizKozep } from './quiz/kozep';
import { exponencialisEgyenletekQuizEmelt } from './quiz/emelt';

/** 6.6 Exponenciális egyenletek: azonos alapra hozás, kiemelés, logaritmusos megoldás, exponenciális folyamatok; emelten új ismeretlen bevezetése, különböző alapok és exponenciális egyenlőtlenségek. */
export const exponencialisEgyenletekSubtopic: GraduationSubtopic = {
  id: 'e-exponencialis-egyenletek',
  title: 'Exponenciális egyenletek',
  requirementsKozep: 'Azonos alapra hozás, kiemelés; aˣ = b megoldása logaritmussal (számológéppel); exponenciális folyamatok egyenletei.',
  requirementsEmelt: 'A középszint anyaga, továbbá új ismeretlen bevezetése (másodfokúra visszavezethető), exponenciális egyenlőtlenségek.',
  lesson: exponencialisEgyenletekTheory,
  workedExamples: exponencialisEgyenletekExamples,
  practiceQuiz: { kozep: exponencialisEgyenletekQuizKozep, emelt: exponencialisEgyenletekQuizEmelt },
};
