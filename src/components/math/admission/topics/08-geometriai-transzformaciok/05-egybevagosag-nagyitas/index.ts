import type { AdmissionSubtopicContent } from '../../../types';
import { egybevagosagTheory } from './theory';
import { egybevagosagExamples } from './examples';
import { egybevagosagQuizHatodik } from './quiz/hatodik';
import { egybevagosagQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 8.5 Egybevágóság, nagyítás és kicsinyítés:
 * - 6. osztály: egybevágó alakzatok felismerése, nagyítás és kicsinyítés négyzethálón, mi változik és mi nem.
 * - 8. osztály: egybevágóság mint transzformációk egymásutánja, hasonlósági arány (k), hosszak, kerület és terület (k²).
 */
export const egybevagosagSubtopic: AdmissionSubtopicContent = {
  id: 'a-trans-egybevagóság', // a régi altéma azonosítója (ékezettel), a korábbi eredmények miatt
  title: 'Egybevágóság, nagyítás és kicsinyítés',
  shortTitle: 'Egybevágóság, nagyítás',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Egybevágó alakzatok felismerése, alakzat nagyítása és kicsinyítése négyzethálón, mi változik és mi nem.',
  requirements9th:
    'Az egybevágóság mint transzformációk egymásutánja, nagyítás és kicsinyítés aránya, a hosszak és a terület változása nagyításkor.',
  lesson: egybevagosagTheory,
  workedExamples: egybevagosagExamples,
  practiceQuiz: {
    '6-osztaly': egybevagosagQuizHatodik,
    '9-osztaly': egybevagosagQuizNyolcadik,
  },
};
