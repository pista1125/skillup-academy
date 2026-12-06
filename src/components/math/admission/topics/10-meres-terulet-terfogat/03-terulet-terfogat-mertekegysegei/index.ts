import type { AdmissionSubtopicContent } from '../../../types';
import { teruletTerfogatMertekTheory } from './theory';
import { teruletTerfogatMertekExamples } from './examples';
import { teruletTerfogatMertekQuizHatodik } from './quiz/hatodik';
import { teruletTerfogatMertekQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 10.3 Terület és térfogat mértékegységei (6. és 8. osztályosoknak).
 */
export const teruletTerfogatMertekSubtopic: AdmissionSubtopicContent = {
  id: 'a-mer-terulet-terfogat-egysegek',
  title: 'Terület és térfogat mértékegységei',
  shortTitle: 'Terület- és térfogat-mértékegységek',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A terület (mm², cm², dm², m²) és a térfogat (cm³, dm³, m³) mértékegységei, a 100-as és 1000-es váltószám, 1 dm³ = 1 liter.',
  requirements9th:
    'Átváltás terület- és térfogat-mértékegységek között (km², ha, m³), vegyes feladatok űrtartalommal.',
  lesson: teruletTerfogatMertekTheory,
  workedExamples: teruletTerfogatMertekExamples,
  practiceQuiz: {
    '6-osztaly': teruletTerfogatMertekQuizHatodik,
    '9-osztaly': teruletTerfogatMertekQuizNyolcadik,
  },
};
