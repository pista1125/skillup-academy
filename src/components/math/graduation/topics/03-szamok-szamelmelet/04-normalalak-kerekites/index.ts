import type { GraduationSubtopic } from '../../../types';
import { normalalakKerekitesTheory } from './theory';
import { normalalakKerekitesExamples } from './examples';
import { normalalakKerekitesKozepQuiz } from './quiz/kozep';
import { normalalakKerekitesEmeltQuiz } from './quiz/emelt';

export const normalalakKerekitesSubtopic: GraduationSubtopic = {
  id: 'e-normalalak-kerekites',
  title: 'Normálalak, kerekítés, becslés',
  shortTitle: 'Normálalak, kerekítés',
  requirementsKozep:
    'Számok normálalakja, műveletek normálalakú számokkal számológéppel; kerekítés adott pontosságra, a végeredmény ésszerű kerekítése, nagyságrendi becslés, mértékegységek átváltása.',
  requirementsEmelt:
    'A középszint anyaga, továbbá a hibaterjedés szemléletes kezelése közelítő értékekkel számolva.',
  lesson: normalalakKerekitesTheory,
  workedExamples: normalalakKerekitesExamples,
  practiceQuiz: {
    kozep: normalalakKerekitesKozepQuiz,
    emelt: normalalakKerekitesEmeltQuiz,
  },
};
