import type { AdmissionSubtopicContent } from '../../../types';
import { muveletekTheory } from './theory';
import { muveletekExamples } from './examples';
import { muveletekQuizNegyedik } from './quiz/negyedik';
import { muveletekQuizHatodik } from './quiz/hatodik';
import { muveletekQuizNyolcadik } from './quiz/nyolcadik';

/** 3.3 Műveletek, műveleti sorrend, egész számok: alapműveletek, műveleti sorrend, ügyes számolás, negatív számok, előjelszabályok, számpiramis. */
export const muveletekSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-muveletek',
  title: 'Műveletek, műveleti sorrend, egész számok',
  shortTitle: 'Műveletek, műveleti sorrend',
  level: 0,
  requirements9th:
    'Műveletek egész számokkal (összeadás, kivonás, szorzás és osztás), előjelszabályok, hatványozás és abszolút érték előjeles számokkal, összetett kifejezések a műveleti sorrend szerint (egymásba ágyazott zárójelek, törtvonal), a műveletek tulajdonságai (kiemelés, disztributivitás), hiányzó számok és jelek pótlása.',
  requirements6th:
    'Műveleti sorrend kerek és szögletes zárójelekkel, negatív számok értelmezése és számegyenese, összehasonlítás, ellentett és abszolút érték, egész számok összeadása és kivonása, távolság a számegyenesen, ügyes csoportosítás, számpiramis és hiányzó szám keresése.',
  requirements8th:
    'Az alapműveletek és tagjaik nevei, írásbeli műveletek ellenőrzése becsléssel és fordított művelettel, műveleti sorrend zárójellel (szorzás és osztás balról jobbra), ügyes számolás és csoportosítás, maradékos osztás, számpiramis, műveleti táblázat és hiányzó szám keresése.',
  lesson: muveletekTheory,
  workedExamples: muveletekExamples,
  practiceQuiz: {
    '8-osztaly': muveletekQuizNegyedik,
    '6-osztaly': muveletekQuizHatodik,
    '9-osztaly': muveletekQuizNyolcadik,
  },
};
