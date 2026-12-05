import type { AdmissionSubtopicContent } from '../../../types';
import { negyszogekTheory } from './theory';
import { negyszogekExamples } from './examples';
import { negyszogekQuizNegyedik } from './quiz/negyedik';
import { negyszogekQuizHatodik } from './quiz/hatodik';
import { negyszogekQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 7.4 Négyszögek és sokszögek (4., 6. és 8. osztályosoknak).
 * A régi „Síkidomok tulajdonságai” azonosítója (`a-geo-sikidomok`) megmarad.
 */
export const negyszogekSubtopic: AdmissionSubtopicContent = {
  id: 'a-geo-sikidomok',
  title: 'Négyszögek és sokszögek',
  shortTitle: 'Négyszögek és sokszögek',
  level: 0,
  requirements8th:
    'A négyzet, a téglalap és más sokszögek felismerése és tulajdonságai (oldalak, csúcsok, derékszögek), alakzatok négyzethálón.',
  requirements6th:
    'A négyszögek osztályozása (trapéz, paralelogramma, rombusz, deltoid, téglalap, négyzet), tulajdonságaik, a négyszög szögeinek összege.',
  requirements9th:
    'Négyszögek és sokszögek tulajdonságai, a négyszögek „családfája”, a sokszög belső szögeinek összege és átlóinak száma, szabályos sokszögek.',
  lesson: negyszogekTheory,
  workedExamples: negyszogekExamples,
  practiceQuiz: {
    '8-osztaly': negyszogekQuizNegyedik,
    '6-osztaly': negyszogekQuizHatodik,
    '9-osztaly': negyszogekQuizNyolcadik,
  },
};
