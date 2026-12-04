import type { AdmissionSubtopicContent } from '../../../types';
import { osztoTobbszorosTheory } from './theory';
import { osztoTobbszorosExamples } from './examples';
import { osztoTobbszorosQuizNegyedik } from './quiz/negyedik';
import { osztoTobbszorosQuizHatodik } from './quiz/hatodik';
import { osztoTobbszorosQuizNyolcadik } from './quiz/nyolcadik';

/** 3.5 Osztó és többszörös: osztópárok, téglalap-modellek, közös osztók/többszörösök, maradékos osztás, négyzetszámok osztói és periodikus maradékok. */
export const osztoTobbszorosSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-oszto',
  title: 'Osztó és többszörös',
  shortTitle: 'Osztó és többszörös',
  level: 0,
  requirements9th:
    'Az osztók száma és paritása (négyzetszámok), osztópárok, többszörösök megszámolása adott intervallumban, maradékos osztás és a maradékok viselkedése (hét napjai, periodikus ismétlődés, együttes maradékos feltételek).',
  requirements6th:
    'Egy szám összes osztója párokba rendezve, négyzetszámok páratlan számú osztója, többszörösök adott tartományban, közös osztók és közös többszörösök felsorolással, maradékos osztás visszafelé és szöveges feladatokban.',
  requirements8th:
    'Az osztó és a többszörös fogalma a szorzótábla alapján, az 1 és önmaga szerepe, egy szám összes osztójának és első többszöröseinek felsorolása, maradékos osztás és ellenőrzése szorzással.',
  lesson: osztoTobbszorosTheory,
  workedExamples: osztoTobbszorosExamples,
  practiceQuiz: {
    '8-osztaly': osztoTobbszorosQuizNegyedik,
    '6-osztaly': osztoTobbszorosQuizHatodik,
    '9-osztaly': osztoTobbszorosQuizNyolcadik,
  },
};
