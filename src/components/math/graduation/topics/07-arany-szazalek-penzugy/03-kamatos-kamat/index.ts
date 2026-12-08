import type { GraduationSubtopic } from '../../../types';
import { kamatosKamatTheory } from './theory';
import { kamatosKamatExamples } from './examples';
import { kamatosKamatQuizKozep } from './quiz/kozep';
import { kamatosKamatQuizEmelt } from './quiz/emelt';

/** 7.3 Kamatos kamat, exponenciális növekedés és csökkenés. */
export const kamatosKamatSubtopic: GraduationSubtopic = {
  id: 'e-kamatos-kamat',
  title: 'Kamatos kamat, exponenciális növekedés és csökkenés',
  shortTitle: 'Kamatos kamat',
  requirementsKozep:
    'Kamatos kamat képlete, egyenletes százalékos növekedés és csökkenés (népesség, értékcsökkenés, bomlás), az időtartam kiszámítása logaritmussal.',
  requirementsEmelt: 'A középszint anyaga, továbbá exponenciális folyamatok modellezése és összehasonlítása.',
  lesson: kamatosKamatTheory,
  workedExamples: kamatosKamatExamples,
  practiceQuiz: { kozep: kamatosKamatQuizKozep, emelt: kamatosKamatQuizEmelt },
};
