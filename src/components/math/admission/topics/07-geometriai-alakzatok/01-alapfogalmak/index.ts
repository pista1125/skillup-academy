import type { AdmissionSubtopicContent } from '../../../types';
import { alapfogalmakTheory } from './theory';
import { alapfogalmakExamples } from './examples';
import { alapfogalmakQuizNegyedik } from './quiz/negyedik';
import { alapfogalmakQuizHatodik } from './quiz/hatodik';
import { alapfogalmakQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 7.1 Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges (4., 6. és 8. osztályosoknak).
 */
export const alapfogalmakSubtopic: AdmissionSubtopicContent = {
  id: 'a-geo-alapfogalmak',
  title: 'Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges',
  shortTitle: 'Alapfogalmak, párhuzamos, merőleges',
  level: 0,
  requirements8th:
    'Pont, egyenes, szakasz, félegyenes felismerése és rajzolása, párhuzamos és merőleges egyenesek felismerése négyzethálón és a környezetünkben.',
  requirements6th:
    'Az alapfogalmak pontos használata, távolság (pont és egyenes távolsága), párhuzamos és merőleges egyenesek szerkesztése.',
  requirements9th:
    'Alapfogalmak és jelölések, pont és egyenes, két párhuzamos egyenes távolsága, ponthalmazok egyszerű esetekben.',
  lesson: alapfogalmakTheory,
  workedExamples: alapfogalmakExamples,
  practiceQuiz: {
    '8-osztaly': alapfogalmakQuizNegyedik,
    '6-osztaly': alapfogalmakQuizHatodik,
    '9-osztaly': alapfogalmakQuizNyolcadik,
  },
};
