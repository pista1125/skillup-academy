import type { AdmissionSubtopicContent } from '../../../types';
import { ertelmezesTheory } from './theory';
import { ertelmezesExamples } from './examples';
import { ertelmezesQuizNegyedik } from './quiz/negyedik';
import { ertelmezesQuizHatodik } from './quiz/hatodik';
import { ertelmezesQuizNyolcadik } from './quiz/nyolcadik';

/** 2.1 A tört értelmezése: egyenlő részek, számláló és nevező, áltört és vegyes szám, tört mint osztás, számegyenes. */
export const ertelmezesSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-ertelmezes',
  title: 'A tört értelmezése',
  shortTitle: 'A tört értelmezése',
  level: 0,
  requirements9th:
    'A tört mint az egész egyenlő részei, mint osztás (hányados, a nevező nem lehet 0) és mint pont a számegyenesen; áltört és vegyes szám átírása; negatív törtek helye a számegyenesen; adott nevezőjű törtek két szám között; az emeletes tört mint osztás; mikor egész szám egy tört.',
  requirements6th:
    'A tört mint az egész egyenlő részei és mint osztás eredménye; számláló, nevező; az egész számok tört alakja; áltört és vegyes szám átírása mindkét irányba; tört ábrázolása és leolvasása a számegyenesen; az egész visszaépítése a részből rajzzal.',
  requirements8th:
    'Az egész egyenlő részei (fél, harmad, negyed, ötöd, tized); számláló és nevező ábráról leolvasva; mennyi hiányzik az egészhez; nem egyenlő részek nem mutatnak törtet; egy csoport törtrésze képpel; minél több részre osztunk, annál kisebb egy rész; másfél.',
  lesson: ertelmezesTheory,
  workedExamples: ertelmezesExamples,
  practiceQuiz: {
    '8-osztaly': ertelmezesQuizNegyedik,
    '6-osztaly': ertelmezesQuizHatodik,
    '9-osztaly': ertelmezesQuizNyolcadik,
  },
};
