import type { AdmissionSubtopicContent } from '../../../types';
import { hasabHengerTheory } from './theory';
import { hasabHengerExamples } from './examples';
import { hasabHengerQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 10.9 Hasáb és henger (kizárólag 8. osztályosoknak / '9-osztaly').
 */
export const hasabHengerSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-hasab-henger',
  title: 'Hasáb és henger',
  shortTitle: 'Hasáb és henger',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Az egyenes hasáb (háromszög, trapéz alapú is) és a henger felszíne és térfogata, a háló és a palást, gyakorlati feladatok.',
  lesson: hasabHengerTheory,
  workedExamples: hasabHengerExamples,
  practiceQuiz: {
    '9-osztaly': hasabHengerQuizNyolcadik,
  },
};
