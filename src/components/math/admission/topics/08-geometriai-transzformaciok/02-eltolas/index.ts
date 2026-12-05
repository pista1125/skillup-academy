import type { AdmissionSubtopicContent } from '../../../types';
import { eltolasTheory } from './theory';
import { eltolasExamples } from './examples';
import { eltolasQuizNegyedik } from './quiz/negyedik';
import { eltolasQuizHatodik } from './quiz/hatodik';
import { eltolasQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 8.2 Eltolás (4., 6. és 8. osztályosoknak).
 */
export const eltolasSubtopic: AdmissionSubtopicContent = {
  id: 'a-trans-eltolas',
  title: 'Eltolás',
  shortTitle: 'Eltolás',
  level: 0,
  requirements8th: 'Alakzat eltolása négyzethálón („3-mal jobbra, 2-vel fel”), az eltolás leolvasása két alakzatból.',
  requirements6th: 'Eltolás négyzethálón, az eltolás iránya és nagysága, eltolt alakzat tulajdonságai.',
  requirements9th: 'Eltolás vektorral, az eltolás tulajdonságai, egymás utáni eltolások, párhuzamos szakaszok.',
  lesson: eltolasTheory,
  workedExamples: eltolasExamples,
  practiceQuiz: {
    '8-osztaly': eltolasQuizNegyedik,
    '6-osztaly': eltolasQuizHatodik,
    '9-osztaly': eltolasQuizNyolcadik,
  },
};
