import type { AdmissionSubtopicContent } from '../../../types';
import { aranyTheory } from './theory';
import { aranyExamples } from './examples';
import { aranyQuizHatodik } from './quiz/hatodik';
import { aranyQuizNyolcadik } from './quiz/nyolcadik';

/** 5.2 Arány, arányos osztás: arány jelentése és egyszerűsítése, mértékegységek, egységrész-módszer, arányok összekapcsolása, keverékek és geometria. */
export const aranySubtopic: AdmissionSubtopicContent = {
  id: 'a-szaz-arany',
  title: 'Arány, arányos osztás',
  shortTitle: 'Arány, arányos osztás',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Az arány jelentése (a : b), egyszerűsítés és mértékegységek egyeztetése, arányos osztás (összeg és különbség), egyszerű keverékek.',
  requirements9th:
    'Többtagú, törtes és tizedestörtes arányok, arányos osztás több részre, arányok összekapcsolása (a : b és b : c), keverési és geometriai feladatok.',
  lesson: aranyTheory,
  workedExamples: aranyExamples,
  practiceQuiz: {
    '6-osztaly': aranyQuizHatodik,
    '9-osztaly': aranyQuizNyolcadik,
  },
};
