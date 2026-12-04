import type { AdmissionSubtopicContent } from '../../../types';
import { kifejezesekTheory } from './theory';
import { kifejezesekExamples } from './examples';
import { kifejezesekQuizHatodik } from './quiz/hatodik';
import { kifejezesekQuizNyolcadik } from './quiz/nyolcadik';

/** 4.2 Betűs kifejezések, helyettesítési érték, összevonás: rövidített írásmód, szövegfordítás, helyettesítés negatív számokkal és törtekkel, egynemű tagok összevonása, geometriai kerület/terület. */
export const kifejezesekSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-kifejezesek',
  title: 'Betűs kifejezések, helyettesítési érték, összevonás',
  shortTitle: 'Betűs kifejezések',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'Betűs kifejezések felírása szövegből, helyettesítési érték kiszámítása, egyszerű összevonás (3a + 2a).',
  requirements9th: 'Algebrai kifejezések felírása és helyettesítési értéke (negatív számokkal, törtekkel is), egynemű kifejezések összevonása.',
  lesson: kifejezesekTheory,
  workedExamples: kifejezesekExamples,
  practiceQuiz: {
    '6-osztaly': kifejezesekQuizHatodik,
    '9-osztaly': kifejezesekQuizNyolcadik,
  },
};
