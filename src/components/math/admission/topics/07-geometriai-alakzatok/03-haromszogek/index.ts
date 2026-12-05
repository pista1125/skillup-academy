import type { AdmissionSubtopicContent } from '../../../types';
import { haromszogekTheory } from './theory';
import { haromszogekExamples } from './examples';
import { haromszogekQuizNegyedik } from './quiz/negyedik';
import { haromszogekQuizHatodik } from './quiz/hatodik';
import { haromszogekQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 7.3 Háromszögek: fajták, belső és külső szögek (4., 6. és 8. osztályosoknak).
 */
export const haromszogekSubtopic: AdmissionSubtopicContent = {
  id: 'a-geo-haromszogek',
  title: 'Háromszögek: fajták, belső és külső szögek',
  shortTitle: 'Háromszögek',
  level: 0,
  requirements8th:
    'Háromszögek felismerése és csoportosítása (derékszögű, egyenlő oldalú), háromszögek számolása ábrán.',
  requirements6th:
    'Háromszögek osztályozása oldalak és szögek szerint, a belső szögek összege 180°, egyenlő szárú háromszög szögei.',
  requirements9th:
    'Belső és külső szögek, a háromszög-egyenlőtlenség, egyenlő szárú és egyenlő oldalú háromszög tulajdonságai, szögszámítás.',
  lesson: haromszogekTheory,
  workedExamples: haromszogekExamples,
  practiceQuiz: {
    '8-osztaly': haromszogekQuizNegyedik,
    '6-osztaly': haromszogekQuizHatodik,
    '9-osztaly': haromszogekQuizNyolcadik,
  },
};
