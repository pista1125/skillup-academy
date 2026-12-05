import type { AdmissionSubtopicContent } from '../../../types';
import { linearisTheory } from './theory';
import { linearisExamples } from './examples';
import { linearisQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 6.5 Lineáris függvények (csak 8. osztályosoknak: '9-osztaly'):
 * az f(x) = ax + b alakú lineáris függvény, meredekség és y-tengelymetszet,
 * zérushely, grafikon ábrázolása, pont illeszkedése az egyenesre,
 * párhuzamos egyenesek, két egyenes metszéspontja és a tengelyekkel bezárt háromszög területe.
 */
export const linearisSubtopic: AdmissionSubtopicContent = {
  id: 'a-fug-linearis',
  title: 'Lineáris függvények',
  shortTitle: 'Lineáris függvények',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Az f(x) = ax + b (y = ax + b) alakú lineáris függvény, a meredekség (a) és az y-tengelymetszet (b) jelentése, zérushely, grafikon ábrázolása, pont illeszkedése az egyenesre, párhuzamos egyenesek, két egyenes metszéspontja és tengelyekkel bezárt háromszög területe.',
  lesson: linearisTheory,
  workedExamples: linearisExamples,
  practiceQuiz: {
    '9-osztaly': linearisQuizNyolcadik,
  },
};
