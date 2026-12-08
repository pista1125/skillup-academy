import type { GraduationSubtopic } from '../../../types';
import { logaritmusosEgyenletekTheory } from './theory';
import { logaritmusosEgyenletekExamples } from './examples';
import { logaritmusosEgyenletekQuizKozep } from './quiz/kozep';
import { logaritmusosEgyenletekQuizEmelt } from './quiz/emelt';

/** 6.7 Logaritmusos egyenletek: definíció, értelmezési tartomány, azonos alap; emelten azonosságok, új ismeretlen, alapváltás, egyenlőtlenségek. */
export const logaritmusosEgyenletekSubtopic: GraduationSubtopic = {
  id: 'e-logaritmusos-egyenletek',
  title: 'Logaritmusos egyenletek',
  requirementsKozep: 'Egyszerű logaritmusos egyenletek a logaritmus definíciója alapján, az értelmezési tartomány figyelembevétele.',
  requirementsEmelt: 'A középszint anyaga, továbbá egyszerű logaritmusos egyenletek az azonosságok alkalmazásával, logaritmusos egyenlőtlenségek.',
  lesson: logaritmusosEgyenletekTheory,
  workedExamples: logaritmusosEgyenletekExamples,
  practiceQuiz: { kozep: logaritmusosEgyenletekQuizKozep, emelt: logaritmusosEgyenletekQuizEmelt },
};
