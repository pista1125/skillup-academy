import type { AdmissionSubtopicContent } from '../../../types';
import { szogekTheory } from './theory';
import { szogekExamples } from './examples';
import { szogekQuizNegyedik } from './quiz/negyedik';
import { szogekQuizHatodik } from './quiz/hatodik';
import { szogekQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 7.2 Szögek és szögpárok (4., 6. és 8. osztályosoknak).
 */
export const szogekSubtopic: AdmissionSubtopicContent = {
  id: 'a-geo-szogek',
  title: 'Szögek és szögpárok',
  shortTitle: 'Szögek és szögpárok',
  level: 0,
  requirements8th:
    'A derékszög, a hegyesszög és a tompaszög felismerése, szögek összehasonlítása, derékszög az óralapon és az alakzatokban.',
  requirements6th:
    'Szögek fajtái és mérése szögmérővel, csúcsszögek, mellékszögek, a teljes szög és az egyenesszög.',
  requirements9th:
    'Szögpárok (csúcs-, mellék-, váltó-, egyállású és kiegészítő szögek) párhuzamos egyeneseknél, szögek kiszámítása ezek alapján.',
  lesson: szogekTheory,
  workedExamples: szogekExamples,
  practiceQuiz: {
    '8-osztaly': szogekQuizNegyedik,
    '6-osztaly': szogekQuizHatodik,
    '9-osztaly': szogekQuizNyolcadik,
  },
};
