import type { AdmissionSubtopicContent } from '../../../types';
import { osszeadasKivonasTheory } from './theory';
import { osszeadasKivonasExamples } from './examples';
import { osszeadasKivonasQuizNegyedik } from './quiz/negyedik';
import { osszeadasKivonasQuizHatodik } from './quiz/hatodik';
import { osszeadasKivonasQuizNyolcadik } from './quiz/nyolcadik';

/** 2.4 Törtek összeadása és kivonása: egyenlő és különböző nevezők, egészből kivonás, vegyes számok, negatív törtek, zárójelek. */
export const osszeadasKivonasSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-tortek', // a régi „Műveletek törtekkel” azonosítója, a korábbi eredmények miatt
  title: 'Törtek összeadása és kivonása',
  shortTitle: 'Összeadás és kivonás',
  level: 0,
  requirements9th:
    'Összeadás és kivonás tetszőleges nevezőkkel, vegyes számokkal, negatív törtekkel és tizedes törtekkel, a felvételi számolási feladatainak típusaiban.',
  requirements6th:
    'Összeadás és kivonás közös nevezővel, egészből kivonás, vegyes számok átlépéssel és kölcsönzéssel, szöveges feladatok.',
  requirements8th:
    'Egyenlő nevezőjű törtek összeadása és kivonása képpel; mennyi hiányzik az egészhez; egyszerű szöveges feladatok.',
  lesson: osszeadasKivonasTheory,
  workedExamples: osszeadasKivonasExamples,
  practiceQuiz: {
    '8-osztaly': osszeadasKivonasQuizNegyedik,
    '6-osztaly': osszeadasKivonasQuizHatodik,
    '9-osztaly': osszeadasKivonasQuizNyolcadik,
  },
};
