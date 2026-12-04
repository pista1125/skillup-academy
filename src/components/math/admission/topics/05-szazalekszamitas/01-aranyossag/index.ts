import type { AdmissionSubtopicContent } from '../../../types';
import { aranyossagTheory } from './theory';
import { aranyossagExamples } from './examples';
import { aranyossagQuizNegyedik } from './quiz/negyedik';
import { aranyossagQuizHatodik } from './quiz/hatodik';
import { aranyossagQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 5.1 Egyenes és fordított arányosság (4., 6. és 8. osztályosoknak).
 */
export const aranyossagSubtopic: AdmissionSubtopicContent = {
  id: 'a-szaz-aranyossag',
  title: 'Egyenes és fordított arányosság',
  shortTitle: 'Egyenes és fordított arányosság',
  level: 0,
  requirements8th:
    'Egyenes arányosság következtetéssel: ha 3 kg 600 Ft, mennyibe kerül 5 kg? Egységre következtetés, „kétszer annyi – kétszer annyi”, egyszerű táblázat kitöltése, nem arányos ellenpéldák.',
  requirements6th:
    'Egyenes és fordított arányosság felismerése és megkülönböztetése, nyilas táblázat, következtetés az egységre és a többszörösére, hétköznapi helyzetek és csapdák (munkások, idő, ár, fix alapdíj).',
  requirements9th:
    'Egyenes (y/x = k) és fordított (x·y = k) arányosság biztos felismerése képlettel, táblázattal és grafikonnal (origón átmenő egyenes vs. hiperbola-ív), összetett többlépcsős következtetések.',
  lesson: aranyossagTheory,
  workedExamples: aranyossagExamples,
  practiceQuiz: {
    '8-osztaly': aranyossagQuizNegyedik,
    '6-osztaly': aranyossagQuizHatodik,
    '9-osztaly': aranyossagQuizNyolcadik,
  },
};
