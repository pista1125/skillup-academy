import type { AdmissionSubtopicContent } from '../../../types';
import { diagramokTheory } from './theory';
import { diagramokExamples } from './examples';
import { diagramokQuizNegyedik } from './quiz/negyedik';
import { diagramokQuizHatodik } from './quiz/hatodik';
import { diagramokQuizNyolcadik } from './quiz/nyolcadik';

/** 11.2 Diagramok olvasása és készítése (mindhárom felvételi szint). */
export const diagramokSubtopic: AdmissionSubtopicContent = {
  id: 'a-stat-diagramok',
  title: 'Diagramok olvasása és készítése',
  shortTitle: 'Diagramok',
  level: 0,
  requirements8th:
    'Oszlopdiagram, csoportosított oszlopdiagram és képdiagram (fél ikonnal) olvasása és kiegészítése, összehasonlítás (mennyivel több?), hiányzó oszlop pótlása táblázatból.',
  requirements6th:
    'Kép-, oszlop-, csoportosított és halmozott oszlopdiagram, valamint vonaldiagram olvasása (változások, legnagyobb növekedés/csökkenés), diagram és táblázat összekapcsolása, kördiagram egyszerű törtrészekkel.',
  requirements9th:
    'Oszlop-, halmozott oszlop-, vonal- és kördiagram (középponti szögek, százalékok: 360° = 100%, 1% = 3,6°), eltérő létszámú diagramok összevetése, félrevezető és csonkított tengelyű diagramok felismerése.',
  lesson: diagramokTheory,
  workedExamples: diagramokExamples,
  practiceQuiz: {
    '8-osztaly': diagramokQuizNegyedik,
    '6-osztaly': diagramokQuizHatodik,
    '9-osztaly': diagramokQuizNyolcadik,
  },
};
