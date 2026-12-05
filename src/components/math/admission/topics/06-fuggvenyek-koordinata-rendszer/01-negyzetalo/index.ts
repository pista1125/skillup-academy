import type { AdmissionSubtopicContent } from '../../../types';
import { negyzetaloTheory } from './theory';
import { negyzetaloExamples } from './examples';
import { negyzetaloQuizNegyedik } from './quiz/negyedik';
import { negyzetaloQuizHatodik } from './quiz/hatodik';
import { negyzetaloQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 6.1 Tájékozódás négyzethálón, helymeghatározás (4., 6. és 8. osztályosoknak).
 */
export const negyzetaloSubtopic: AdmissionSubtopicContent = {
  id: 'a-fug-negyzetalo',
  title: 'Tájékozódás négyzethálón, helymeghatározás',
  shortTitle: 'Tájékozódás négyzethálón',
  level: 0,
  requirements8th:
    'Helymeghatározás sakktábla-jelöléssel (pl. B3), lépések leírása („2 jobbra, 3 fel”), útvonal követése és megadása négyzethálón, irányváltások.',
  requirements6th:
    'Helymeghatározás négyzethálón és sakktáblán, útvonalak leírása és összehasonlítása, a legrövidebb út (Manhattan-távolság), akadályok kikerülése, átvezetés a koordináta-rendszerhez.',
  requirements9th:
    'Helymeghatározás és relatív elmozdulások négyzethálón (jobbra/balra, fel/le), lépéssorozatok összevonása, legrövidebb utak száma rácson akadályokkal, átmenet a derékszögű koordináta-rendszerbe.',
  lesson: negyzetaloTheory,
  workedExamples: negyzetaloExamples,
  practiceQuiz: {
    '8-osztaly': negyzetaloQuizNegyedik,
    '6-osztaly': negyzetaloQuizHatodik,
    '9-osztaly': negyzetaloQuizNyolcadik,
  },
};
