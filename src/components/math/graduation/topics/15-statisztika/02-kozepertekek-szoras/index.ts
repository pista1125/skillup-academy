import type { GraduationSubtopic } from '../../../types';
import { kozepertekekSzorasTheory } from './theory';
import { kozepertekekSzorasExamples } from './examples';
import { kozepertekekSzorasQuizKozep } from './quiz/kozep';
import { kozepertekekSzorasQuizEmelt } from './quiz/emelt';

/** 15.2 Középértékek és szóródás. */
export const kozepertekekSzorasSubtopic: GraduationSubtopic = {
  id: 'e-kozepertekek-szoras',
  title: 'Középértékek és szóródás',
  shortTitle: 'Átlag, medián, szórás',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Átlag, súlyozott átlag, medián, módusz, terjedelem, szórás kiszámítása; hiányzó adat meghatározása adott jellemzőkből; a dobozdiagram leolvasása.',
  requirementsEmelt:
    'A középszint anyaga, továbbá kvartilisek, dobozdiagram (sodrófa-diagram) készítése, a jellemzők változása az adatok transzformálásakor.',
  lesson: kozepertekekSzorasTheory,
  workedExamples: kozepertekekSzorasExamples,
  practiceQuiz: { kozep: kozepertekekSzorasQuizKozep, emelt: kozepertekekSzorasQuizEmelt },
};
