import type { GraduationSubtopic } from '../../../types';
import { varhatoErtekGeometriaiTheory } from './theory';
import { varhatoErtekGeometriaiExamples } from './examples';
import { varhatoErtekGeometriaiQuizEmelt } from './quiz/emelt';

/** 16.4 Várható érték, geometriai valószínűség (kizárólag emelt szint). */
export const varhatoErtekGeometriaiSubtopic: GraduationSubtopic = {
  id: 'e-varhato-ertek-geometriai',
  title: 'Várható érték, geometriai valószínűség',
  shortTitle: 'Várható érték',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'Valószínűségi változó, eloszlás, várható érték (játékok, nyeremény „megéri-e”), geometriai valószínűség hossz- és területarányokkal.',
  lesson: varhatoErtekGeometriaiTheory,
  workedExamples: varhatoErtekGeometriaiExamples,
  practiceQuiz: { emelt: varhatoErtekGeometriaiQuizEmelt },
};
