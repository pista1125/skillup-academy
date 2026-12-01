import type { AdmissionSubtopicContent } from '../../../types';
import { allitasokTheory } from './theory';
import { allitasokExamples } from './examples';
import { allitasokQuizNegyedik } from './quiz/negyedik';
import { allitasokQuizHatodik } from './quiz/hatodik';
import { allitasokQuizNyolcadik } from './quiz/nyolcadik';
// Ideiglenes: a régi kvíz, amíg az altéma saját kvíze el nem készül.

/** 1.2 Állítások és a logika nyelve: igaz/hamis, tagadás, és/vagy, minden/van olyan, ellenpélda, ha…akkor. */
export const allitasokSubtopic: AdmissionSubtopicContent = {
  // A régi „Matematikai állítások” altéma azonosítója, hogy a kvízeredmények megmaradjanak.
  id: 'a-logic-allitasok',
  title: 'Állítások és a logika nyelve (és, vagy, nem, minden, van olyan, ha… akkor)',
  shortTitle: 'Állítások, a logika nyelve',
  level: 0,
  requirements9th:
    'Állítások igazságértékének eldöntése és indoklása (ellenpéldával); az „és”, a megengedő „vagy”, a „nem”, a „minden”, a „van olyan” és tagadásuk; „legalább”, „legfeljebb”, „pontosan” és tagadásuk; „ha …, akkor …” állítás, mikor hamis, megfordítása; egyszerű igazságtáblázat; logikai következtetéses fejtörők.',
  requirements6th:
    'Mi állítás és mi nem (kérdés, felszólítás, vélemény); igaz és hamis állítások eldöntése; az „és” és a megengedő „vagy” igazsága; a „minden” és a „van olyan” tagadása; ellenpélda a cáfolatban, egy példa nem bizonyít „minden”-t.',
  requirements8th:
    'Igaz és hamis állítások a matematikában és a hétköznapokban; az „és”, „vagy”, „nem”, „minden”, „van olyan”, „egyik sem” szavak jelentése; ellenpélda; állítás egyszerű tagadása.',
  lesson: allitasokTheory,
  workedExamples: allitasokExamples,
  practiceQuiz: {
    '8-osztaly': allitasokQuizNegyedik,
    '6-osztaly': allitasokQuizHatodik,
    '9-osztaly': allitasokQuizNyolcadik,
  },
};
