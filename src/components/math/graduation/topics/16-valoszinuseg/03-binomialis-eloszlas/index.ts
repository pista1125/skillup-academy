import type { GraduationSubtopic } from '../../../types';
import { binomialisEloszlasTheory } from './theory';
import { binomialisEloszlasExamples } from './examples';
import { binomialisEloszlasQuizEmelt } from './quiz/emelt';

/** 16.3 Visszatevéses és visszatevés nélküli mintavétel (kizárólag emelt szint). */
export const binomialisEloszlasSubtopic: GraduationSubtopic = {
  id: 'e-binomialis-eloszlas',
  title: 'Visszatevéses és visszatevés nélküli mintavétel',
  shortTitle: 'Mintavétel, binomiális eloszlás',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'Visszatevéses mintavétel (binomiális eloszlás) és visszatevés nélküli mintavétel (hipergeometrikus eloszlás) képlete és alkalmazása; 2024 óta csak emelt szinten.',
  lesson: binomialisEloszlasTheory,
  workedExamples: binomialisEloszlasExamples,
  practiceQuiz: { emelt: binomialisEloszlasQuizEmelt },
};
