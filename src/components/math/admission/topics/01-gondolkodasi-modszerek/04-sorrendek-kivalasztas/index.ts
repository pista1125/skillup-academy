import type { AdmissionSubtopicContent } from '../../../types';
import { sorrendekTheory } from './theory';
import { sorrendekExamples } from './examples';
import { sorrendekQuizNegyedik } from './quiz/negyedik';
import { sorrendekQuizHatodik } from './quiz/hatodik';
import { sorrendekQuizNyolcadik } from './quiz/nyolcadik';
// Ideiglenes: a régi „Elemi kombinatorika” kvíz, amíg az altéma saját kvíze el nem készül.

/** 1.4 Sorrendek és kiválasztások: sorba rendezés, párok, csoportok, „számít-e a sorrend”. */
export const sorrendekSubtopic: AdmissionSubtopicContent = {
  id: 'a-comb-sorrend',
  title: 'Sorrendek és kiválasztások (sorba rendezés, párok, csoportok)',
  shortTitle: 'Sorrendek és kiválasztások',
  level: 0,
  requirements9th:
    'Különböző elemek összes és részleges sorrendje szorzattal; párok és 3 fős csoportok kiválasztása, ha a sorrend nem számít (osztás az ismétlődések számával); ismétlődő elemek sorrendje; egymás mellé ültetés (összeragasztás), szélső hely; sokszög átlóinak száma.',
  requirements6th:
    'Sorba rendezés felsorolással, ágrajzzal és szorzattal (pl. 5 · 4 · 3 · 2 · 1); részleges sorrend (dobogó); párok száma, ha a sorrend nem számít (kézfogás, körmérkőzés), a 2-vel osztás indoklása.',
  requirements8th:
    '3–4 dolog vagy ember sorba állítása rendszeres felsorolással és ágrajzzal; párok felsorolása (kézfogás, meccsek); annak eldöntése, hogy számít-e a sorrend.',
  lesson: sorrendekTheory,
  workedExamples: sorrendekExamples,
  practiceQuiz: {
    '8-osztaly': sorrendekQuizNegyedik,
    '6-osztaly': sorrendekQuizHatodik,
    '9-osztaly': sorrendekQuizNyolcadik,
  },
};
