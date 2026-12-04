import type { AdmissionSubtopicContent } from '../../../types';
import { mozgasTheory } from './theory';
import { mozgasExamples } from './examples';
import { mozgasQuizHatodik } from './quiz/hatodik';
import { mozgasQuizNyolcadik } from './quiz/nyolcadik';

/** 4.8 Mozgásos feladatok (út, idő, sebesség): s = v · t, mértékegységek, találkozás, utolérés, átlagsebesség, idő–út grafikon. */
export const mozgasSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-mozgas',
  title: 'Mozgásos feladatok (út, idő, sebesség)',
  shortTitle: 'Mozgásos feladatok',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Az út, az idő és a sebesség kapcsolata (s = v · t), idő- és sebesség-mértékegységek (óra–perc, km/h ↔ m/s), többszakaszos utak és egyszerű találkozás.',
  requirements9th:
    'Egyidejű és eltérő indulású találkozás, utolérés azonos irányban, átlagsebesség és csapdái, valamint az idő–út grafikon leolvasása és értelmezése.',
  lesson: mozgasTheory,
  workedExamples: mozgasExamples,
  practiceQuiz: {
    '6-osztaly': mozgasQuizHatodik,
    '9-osztaly': mozgasQuizNyolcadik,
  },
};
