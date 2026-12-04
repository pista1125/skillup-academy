import type { AdmissionSubtopicContent } from '../../../types';
import { szamrendszerekTheory } from './theory';
import { szamrendszerekExamples } from './examples';
import { szamrendszerekQuizNyolcadik } from './quiz/nyolcadik';

/** 3.10 Számrendszerek (csak 8. osztályosoknak: '9-osztaly'): helyiértékes írásmód b alapban, átváltás oda-vissza, 2/3/5/8/16-os számrendszer, műveletek és ismeretlen alap. */
export const szamrendszerekSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-rendszerek',
  title: 'Számrendszerek',
  shortTitle: 'Számrendszerek',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'A helyiértékes írásmód más alapú számrendszerekben, átírás a tízes és a kettes (és más) számrendszer között.',
  lesson: szamrendszerekTheory,
  workedExamples: szamrendszerekExamples,
  practiceQuiz: {
    '9-osztaly': szamrendszerekQuizNyolcadik,
  },
};
