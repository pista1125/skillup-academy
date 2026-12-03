import type { AdmissionSubtopicContent } from '../../../types';
import { osszetettTheory } from './theory';
import { osszetettExamples } from './examples';
import { osszetettQuizNyolcadik } from './quiz/nyolcadik';

/** 2.9 Negatív törtek, összetett kifejezések (csak 8. osztályosoknak): előjelek, hatványok, műveleti sorrend, emeletes törtek, alakválasztás. */
export const osszetettSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-osszetett',
  title: 'Negatív törtek, összetett kifejezések',
  shortTitle: 'Negatív törtek, összetett kifejezések',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Műveletek negatív törtekkel és hatványokkal, összetett kifejezések a műveleti sorrend szerint, emeletes törtek, mikor érdemes tört és mikor tizedes tört alakban számolni.',
  lesson: osszetettTheory,
  workedExamples: osszetettExamples,
  practiceQuiz: {
    '9-osztaly': osszetettQuizNyolcadik,
  },
};
