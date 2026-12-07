import type { GraduationSubtopic } from '../../../types';
import { lesson } from './theory';
import { workedExamples } from './examples';
import { emelt } from './quiz/emelt';

export const grafBizonyitasokSubtopic: GraduationSubtopic = {
  id: 'e-graf-bizonyitasok',
  title: 'Gráfelméleti tételek és bizonyítások',
  shortTitle: 'Gráfos bizonyítások',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'A páratlan fokú csúcsok száma páros; minden legalább kétpontú egyszerű gráfban van két azonos fokszámú csúcs; fák tulajdonságai (n csúcs, n − 1 él). Bizonyítások leírása vizsgaszinten.',
  lesson,
  workedExamples,
  practiceQuiz: { emelt },
};
