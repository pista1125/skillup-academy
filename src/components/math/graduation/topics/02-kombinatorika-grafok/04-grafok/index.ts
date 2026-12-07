import type { GraduationSubtopic } from '../../../types';
import { grafokTheory } from './theory';
import { grafokExamples } from './examples';
import { grafokQuizKozep } from './quiz/kozep';
import { grafokQuizEmelt } from './quiz/emelt';

/** 2.4 Gráfok alapjai: csúcs, él, fokszám, egyszerű és teljes gráf, összefüggőség, fa, kör, kézfogás-tétel; emelten séta/út/körséta, komplementer, izomorfia, Kₙ élszáma. */
export const grafokSubtopic: GraduationSubtopic = {
  id: 'e-grafok',
  title: 'Gráfok alapjai',
  requirementsKozep:
    'Gráf, csúcs, él, fokszám, egyszerű gráf, teljes gráf, összefüggő gráf, fa, kör; a fokszámok összege az élek számának kétszerese. Gráf mint modell (ismeretségek, mérkőzések).',
  requirementsEmelt:
    'A középszint anyaga, továbbá séta, út, körséta, komplementer gráf, izomorf gráfok, az n pontú teljes gráf élszáma.',
  lesson: grafokTheory,
  workedExamples: grafokExamples,
  practiceQuiz: { kozep: grafokQuizKozep, emelt: grafokQuizEmelt },
};
