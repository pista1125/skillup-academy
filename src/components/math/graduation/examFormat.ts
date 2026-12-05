import type { GradLevel } from './types';

/**
 * Az írásbeli vizsga szerkezete a 2024-től érvényes vizsgaleírás szerint.
 * Források: Oktatási Hivatal sajtóanyag (2024. május 7.), Új Köznevelés „Érettségi változások: MATEMATIKA”.
 * A részenkénti pontszámokat a valódi feladatsorokból (E2) pontosítjuk, ezért itt nem szerepelnek.
 */
export interface ExamPart {
  name: string;
  minutes?: number;
  description: string;
}

export interface ExamFormat {
  totalMinutes: number;
  parts: ExamPart[];
  notes: string[];
}

export const EXAM_FORMAT: Record<GradLevel, ExamFormat> = {
  kozep: {
    totalMinutes: 180,
    parts: [
      {
        name: 'I. feladatlap',
        minutes: 45,
        description: '10–12 rövid feladat: alapfogalmak, definíciók, egyszerű összefüggések.',
      },
      {
        name: 'II. feladatlap – A rész',
        description: '3 összetett feladat, mindegyiket meg kell oldani.',
      },
      {
        name: 'II. feladatlap – B rész',
        description: '3 azonos pontértékű feladat, ebből 2-t kell megoldani – csak kettő értékelhető.',
      },
    ],
    notes: [
      'A II. feladatlapra 135 perc jut; az időt a két feladatlapon belül szabadon oszthatod be.',
      'Segédeszköz: függvénytáblázat (akár többféle), szöveg tárolására nem alkalmas zsebszámológép, körző, vonalzó, szögmérő.',
    ],
  },
  emelt: {
    totalMinutes: 240,
    parts: [
      {
        name: 'I. rész',
        description: '4 feladat, több részkérdéssel.',
      },
      {
        name: 'II. rész',
        description: '5 azonos pontértékű feladat, ebből 4-et kell megoldani – csak négy értékelhető.',
      },
    ],
    notes: [
      'Az időt a két rész között szabadon oszthatod be.',
      'Kötelező szóbeli vizsga (35 pont), legalább 20 tételből: egy definíció, egy tétel kimondása és bizonyítása, egy kitűzött feladat és egy alkalmazás.',
      'Segédeszköz: függvénytáblázat, szöveg tárolására nem alkalmas zsebszámológép, körző, vonalzó, szögmérő.',
    ],
  },
};
