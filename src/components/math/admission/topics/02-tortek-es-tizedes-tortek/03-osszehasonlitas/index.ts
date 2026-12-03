import type { AdmissionSubtopicContent } from '../../../types';
import { osszehasonlitasTheory } from './theory';
import { osszehasonlitasExamples } from './examples';
import { osszehasonlitasQuizNegyedik } from './quiz/negyedik';
import { osszehasonlitasQuizHatodik } from './quiz/hatodik';
import { osszehasonlitasQuizNyolcadik } from './quiz/nyolcadik';

/** 2.3 Törtek összehasonlítása és sorba rendezése: egyenlő nevező/számláló, félhez/egészhez viszonyítás, közös nevező, negatív törtek, sorba rendezés. */
export const osszehasonlitasSubtopic: AdmissionSubtopicContent = {
  id: 'a-frac-osszehasonlitas',
  title: 'Törtek összehasonlítása és sorba rendezése',
  shortTitle: 'Összehasonlítás és sorba rendezés',
  level: 0,
  requirements9th:
    'Összehasonlítás és sorba rendezés (negatív törtekkel is), két tört közé eső törtek, tört és tizedes tört összehasonlítása, távolság 0-tól és 1-től.',
  requirements6th:
    'Összehasonlítás közös nevezővel és közös számlálóval, viszonyítás félhez és egészhez, a tört helye a számegyenesen, sorba rendezés, vegyes számok összehasonlítása.',
  requirements8th:
    'Egyenlő nevezőjű és egyenlő számlálójú törtek összehasonlítása képpel, egységtörtek sorrendje, viszonyítás a félhez és az egészhez.',
  lesson: osszehasonlitasTheory,
  workedExamples: osszehasonlitasExamples,
  practiceQuiz: {
    '8-osztaly': osszehasonlitasQuizNegyedik,
    '6-osztaly': osszehasonlitasQuizHatodik,
    '9-osztaly': osszehasonlitasQuizNyolcadik,
  },
};
