import type { GraduationSubtopic } from '../../../types';
import { halmazmuveletekTheory } from './theory';
import { halmazmuveletekExamples } from './examples';
import { halmazmuveletekQuizKozep } from './quiz/kozep';
import { halmazmuveletekQuizEmelt } from './quiz/emelt';

/** 1.1 Halmazok, halmazműveletek, Venn-diagram: alapműveletek, 2-3 halmazos Venn-diagram és logikai szita; emelten műveleti tulajdonságok, De Morgan, szélsőérték. */
export const halmazmuveletekSubtopic: GraduationSubtopic = {
  id: 'e-halmazmuveletek',
  title: 'Halmazok, halmazműveletek, Venn-diagram',
  shortTitle: 'Halmazok, Venn-diagram',
  requirementsKozep:
    'Halmazok megadása, részhalmaz, üres halmaz; unió, metszet, különbség, komplementer. Venn-diagram két-három halmazzal, a logikai szita elve két-három halmazra (2024 óta középszinten is).',
  requirementsEmelt:
    'A középszint anyaga, továbbá a halmazműveletek tulajdonságai (kommutativitás, asszociativitás, disztributivitás, De Morgan-azonosságok) és ezek indoklása, összetettebb szitás feladatok.',
  lesson: halmazmuveletekTheory,
  workedExamples: halmazmuveletekExamples,
  practiceQuiz: { kozep: halmazmuveletekQuizKozep, emelt: halmazmuveletekQuizEmelt },
};
