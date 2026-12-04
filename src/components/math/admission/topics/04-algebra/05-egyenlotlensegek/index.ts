import type { AdmissionSubtopicContent } from '../../../types';
import { egyenlotlensegekTheory } from './theory';
import { egyenlotlensegekExamples } from './examples';
import { egyenlotlensegekQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 4.5 Egyenlőtlenségek (csak 8. osztályosoknak: '9-osztaly'):
 * egyenlőtlenségi jelek, magyar kulcsszavak (legalább, legfeljebb), negatív szorzás/osztás szabálya,
 * számegyeneses ábrázolás, kettős egyenlőtlenségek, egész megoldások és szöveges feladatok.
 */
export const egyenlotlensegekSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-egyenlotlensegek',
  title: 'Egyenlőtlenségek',
  shortTitle: 'Egyenlőtlenségek',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Elsőfokú egyenlőtlenségek megoldása (a negatív számmal való szorzás és osztás szabálya), a megoldáshalmaz a számegyenesen, kettős egyenlőtlenségek, egész megoldások, „legalább, legfeljebb” a szöveges feladatokban.',
  lesson: egyenlotlensegekTheory,
  workedExamples: egyenlotlensegekExamples,
  practiceQuiz: {
    '9-osztaly': egyenlotlensegekQuizNyolcadik,
  },
};
