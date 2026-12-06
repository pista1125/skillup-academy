import type { AdmissionSubtopicContent } from '../../../types';
import { kozepertekekTheory } from './theory';
import { kozepertekekExamples } from './examples';
import { kozepertekekQuizHatodik } from './quiz/hatodik';
import { kozepertekekQuizNyolcadik } from './quiz/nyolcadik';

/** 11.3 Középértékek: átlag, medián, módusz, terjedelem – számtani és súlyozott átlag, egyesített átlag, medián, módusz, terjedelem, kiugró érték és transzformációk. */
export const kozepertekekSubtopic: AdmissionSubtopicContent = {
  id: 'a-stat-jellemzok', // a régi „Adatsorok jellemzői” azonosítója, a korábbi eredmények miatt
  title: 'Középértékek: átlag, medián, módusz, terjedelem',
  shortTitle: 'Átlag, medián, módusz',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Az átlag kiszámítása és jelentése, átlag diagramról és táblázatból, hiányzó adat az átlagból, a módusz (leggyakoribb érték) és a terjedelem.',
  requirements9th:
    'Átlag, medián, módusz és terjedelem, súlyozott és egyesített átlag, hiányzó adat az átlagból, új adat és transzformációk hatása, kiugró érték: melyik középérték mit mutat.',
  lesson: kozepertekekTheory,
  workedExamples: kozepertekekExamples,
  practiceQuiz: {
    '6-osztaly': kozepertekekQuizHatodik,
    '9-osztaly': kozepertekekQuizNyolcadik,
  },
};
