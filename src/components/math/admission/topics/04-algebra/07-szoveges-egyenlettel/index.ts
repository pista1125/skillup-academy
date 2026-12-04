import type { AdmissionSubtopicContent } from '../../../types';
import { szovegesEgyenlettelTheory } from './theory';
import { szovegesEgyenlettelExamples } from './examples';
import { szovegesEgyenlettelQuizHatodik } from './quiz/hatodik';
import { szovegesEgyenlettelQuizNyolcadik } from './quiz/nyolcadik';

/** 4.7 Szöveges feladatok egyenlettel – teljes tananyag, kidolgozott példák és évfolyamszintű gyakorló kvízek (6. és 8. osztály). */
export const szovegesEgyenlettelSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-szoveges',
  title: 'Szöveges feladatok egyenlettel',
  shortTitle: 'Szöveges feladatok egyenlettel',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'Egyszerű szöveges feladatok egyenlettel: ismeretlen jelölése, az egyenlet felírása, ellenőrzés a szöveg alapján.',
  requirements9th: 'Egyenlettel megoldható szöveges feladatok a felvételi szintjén: életkor, egymást követő számok, kétjegyű számok, törtrészek és maradék, geometria, „írd le a számolás menetét”.',
  lesson: szovegesEgyenlettelTheory,
  workedExamples: szovegesEgyenlettelExamples,
  practiceQuiz: {
    '6-osztaly': szovegesEgyenlettelQuizHatodik,
    '9-osztaly': szovegesEgyenlettelQuizNyolcadik,
  },
};
