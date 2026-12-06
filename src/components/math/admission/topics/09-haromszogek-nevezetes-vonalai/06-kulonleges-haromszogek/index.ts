import type { AdmissionSubtopicContent } from '../../../types';
import { kulonlegesExamples } from './examples';
import { kulonlegesQuizNyolcadik } from './quiz/nyolcadik';
import { kulonlegesTheory } from './theory';

/**
 * 9.6 Nevezetes vonalak különleges háromszögekben (csak 8. osztályosoknak: '9-osztaly').
 */
export const kulonlegesSubtopic: AdmissionSubtopicContent = {
  id: 'a-hvon-kulonleges',
  title: 'Nevezetes vonalak különleges háromszögekben',
  shortTitle: 'Különleges háromszögek',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Egyenlő szárú, egyenlő oldalú és derékszögű háromszögben egybeeső nevezetes vonalak (a szimmetriatengely egyben magasság, súlyvonal és szögfelező), következtetések és szögszámítás ezekből.',
  lesson: kulonlegesTheory,
  workedExamples: kulonlegesExamples,
  practiceQuiz: {
    '9-osztaly': kulonlegesQuizNyolcadik,
  },
};
