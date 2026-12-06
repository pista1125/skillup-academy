import type { AdmissionSubtopicContent } from '../../../types';
import { teglatestTheory } from './theory';
import { teglatestExamples } from './examples';
import { teglatestQuizNegyedik } from './quiz/negyedik';
import { teglatestQuizHatodik } from './quiz/hatodik';
import { teglatestQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 10.8 Téglatest és kocka felszíne és térfogata (4., 6. és 8. osztályosoknak).
 */
export const teglatestSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-teglatest',
  title: 'Téglatest és kocka felszíne és térfogata',
  shortTitle: 'Téglatest és kocka',
  level: 0,
  requirements8th:
    'A téglatest térfogata kiskockák megszámolásával, hány kiskocka fér a dobozba, a lapok száma és alakja.',
  requirements6th:
    'A téglatest és a kocka felszíne és térfogata, hiányzó él a térfogatból, összerakott testek.',
  requirements9th:
    'Felszín és térfogat összetett, egybevágó kockákból vagy hasábokból ragasztott testeknél; a felszín változása ragasztáskor.',
  lesson: teglatestTheory,
  workedExamples: teglatestExamples,
  practiceQuiz: {
    '8-osztaly': teglatestQuizNegyedik,
    '6-osztaly': teglatestQuizHatodik,
    '9-osztaly': teglatestQuizNyolcadik,
  },
};
