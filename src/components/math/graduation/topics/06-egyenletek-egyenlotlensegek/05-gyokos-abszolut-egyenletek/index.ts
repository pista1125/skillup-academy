import type { GraduationSubtopic } from '../../../types';
import { gyokosAbszolutEgyenletekTheory } from './theory';
import { gyokosAbszolutEgyenletekExamples } from './examples';
import { gyokosAbszolutEgyenletekQuizKozep } from './quiz/kozep';
import { gyokosAbszolutEgyenletekQuizEmelt } from './quiz/emelt';

/** 6.5 Négyzetgyökös és abszolútértékes egyenletek: 4 lépés, hamis gyök, |x − a| = b, √(x²) = |x|; emelten két gyök, új ismeretlen, esetszétválasztás. */
export const gyokosAbszolutEgyenletekSubtopic: GraduationSubtopic = {
  id: 'e-gyokos-abszolut-egyenletek',
  title: 'Négyzetgyökös és abszolútértékes egyenletek',
  shortTitle: 'Gyökös, abszolútértékes egyenletek',
  requirementsKozep: 'Egyszerű négyzetgyökös egyenletek (értelmezési tartomány, négyzetre emelés, ellenőrzés); |x − a| = b típusú egyenletek.',
  requirementsEmelt: 'A középszint anyaga, továbbá összetettebb gyökös egyenletek és egyszerű abszolútértékes egyenletek esetszétválasztással.',
  lesson: gyokosAbszolutEgyenletekTheory,
  workedExamples: gyokosAbszolutEgyenletekExamples,
  practiceQuiz: { kozep: gyokosAbszolutEgyenletekQuizKozep, emelt: gyokosAbszolutEgyenletekQuizEmelt },
};
