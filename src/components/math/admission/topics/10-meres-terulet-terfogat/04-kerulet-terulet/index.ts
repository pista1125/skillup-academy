import type { AdmissionSubtopicContent } from '../../../types';
import { keruletTeruletExamples } from './examples';
import { keruletTeruletQuizHatodik } from './quiz/hatodik';
import { keruletTeruletQuizNegyedik } from './quiz/negyedik';
import { keruletTeruletQuizNyolcadik } from './quiz/nyolcadik';
import { keruletTeruletTheory } from './theory';

/**
 * 10.4 Kerület és terület: téglalap, négyzet, összetett alakzatok (4., 6. és 8. osztályosoknak).
 */
export const keruletTeruletSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-kerulet-terulet',
  title: 'Kerület és terület: téglalap, négyzet, összetett alakzatok',
  shortTitle: 'Kerület és terület',
  level: 0,
  requirements8th:
    'Kerület és terület négyzetrácson (négyzetek számolása), a téglalap és a négyzet kerülete, egyszerű összetett alakzatok.',
  requirements6th:
    'A téglalap és a négyzet kerülete és területe, összerakott téglalapok, kivágás és kiegészítés, hiányzó oldal a területből.',
  requirements9th:
    'Összetett alakzatok kerülete és területe darabolással és kiegészítéssel, a kerület és a terület változása az oldalak változásakor.',
  lesson: keruletTeruletTheory,
  workedExamples: keruletTeruletExamples,
  practiceQuiz: {
    '8-osztaly': keruletTeruletQuizNegyedik,
    '6-osztaly': keruletTeruletQuizHatodik,
    '9-osztaly': keruletTeruletQuizNyolcadik,
  },
};
