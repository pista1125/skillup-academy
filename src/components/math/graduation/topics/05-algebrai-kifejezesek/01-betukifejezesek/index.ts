import type { GraduationSubtopic } from '../../../types';
import { betukifejezesekTheory } from './theory';
import { betukifejezesekExamples } from './examples';
import { betukifejezesekKozepQuiz } from './quiz/kozep';
import { betukifejezesekEmeltQuiz } from './quiz/emelt';

export const betukifejezesekSubtopic: GraduationSubtopic = {
  id: 'e-betukifejezesek',
  title: 'Műveletek betűkifejezésekkel',
  shortTitle: 'Betűkifejezések',
  requirementsKozep:
    'Egynemű kifejezések összevonása, polinomok szorzása, helyettesítési érték kiszámítása, képletek átrendezése adott változóra (pl. fizikai, geometriai képletek).',
  requirementsEmelt: 'A középszint anyaga, összetettebb átalakításokkal és paraméteres kifejezésekkel.',
  lesson: betukifejezesekTheory,
  workedExamples: betukifejezesekExamples,
  practiceQuiz: {
    kozep: betukifejezesekKozepQuiz,
    emelt: betukifejezesekEmeltQuiz,
  },
};
