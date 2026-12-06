import type { AdmissionSubtopicContent } from '../../../types';
import { magassagTheory } from './theory';
import { magassagExamples } from './examples';
import { magassagQuizHatodik } from './quiz/hatodik';
import { magassagQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 9.3 Magasságvonal, magasságpont (6. és 8. osztályosoknak).
 * Megőrzött régi azonosító: 'a-hvon-nevezetes'.
 */
export const magassagSubtopic: AdmissionSubtopicContent = {
  id: 'a-hvon-nevezetes',
  title: 'Magasságvonal, magasságpont',
  shortTitle: 'Magasságvonal',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A háromszög magassága (merőleges a csúcsból a szemközti oldalra), magasság rajzolása, a magasság szerepe a területben.',
  requirements9th:
    'A magasságvonalak hegyes-, derék- és tompaszögű háromszögben, a magasságpont helye, magasság és terület kapcsolata.',
  lesson: magassagTheory,
  workedExamples: magassagExamples,
  practiceQuiz: {
    '6-osztaly': magassagQuizHatodik,
    '9-osztaly': magassagQuizNyolcadik,
  },
};
