import type { AdmissionSubtopicContent } from '../../../types';
import { koordinataTranszfTheory } from './theory';
import { koordinataTranszfExamples } from './examples';
import { koordinataTranszfQuizNyolcadik } from './quiz/nyolcadik';

/** 8.6 Transzformációk a koordináta-rendszerben: tükrözések tengelyekre/origóra/egyenesekre, vektoros eltolás, 90°/180°-os forgatás, sokszögek transzformálása. */
export const koordinataTranszfSubtopic: AdmissionSubtopicContent = {
  id: 'a-trans-koordinata',
  title: 'Transzformációk a koordináta-rendszerben',
  shortTitle: 'Transzformációk koordinátákkal',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Tükrözés az x és az y tengelyre, illetve az origóra, eltolás a koordináta-rendszerben, a csúcsok koordinátáinak változása, tükörkép-alakzat rajzolása.',
  lesson: koordinataTranszfTheory,
  workedExamples: koordinataTranszfExamples,
  practiceQuiz: {
    '9-osztaly': koordinataTranszfQuizNyolcadik,
  },
};
