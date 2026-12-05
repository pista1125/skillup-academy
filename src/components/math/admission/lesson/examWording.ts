import { createContext } from 'react';

/** A vizsgától függő feliratok a közös tananyag-megjelenítőben és gyakorló kvízben (felvételi / érettségi). */
export interface ExamWording {
  /** Az „exam-focus” blokk címe. */
  focus: string;
  /** Az „exam-task” blokk címkéje. */
  task: string;
  /** A legnehezebb (3.) szint neve. */
  top: string;
  /** A kvíz 3. szintjének alcíme. */
  topSubtitle: string;
  /** Kvíz-eredmény ≥ 90%-nál. */
  excellent: string;
}

export const FELVETELI_WORDING: ExamWording = {
  focus: 'Mit kér ebből a felvételi?',
  task: 'Így jöhet a felvételin',
  top: 'Felvételi szint',
  topSubtitle: 'Felvételi szintű feladatok',
  excellent: 'Kiváló! Ez felvételi szint.',
};

export const ERETTSEGI_WORDING: ExamWording = {
  focus: 'Mit kér ebből az érettségi?',
  task: 'Így jöhet az érettségin',
  top: 'Érettségi szint',
  topSubtitle: 'Érettségi szintű feladatok',
  excellent: 'Kiváló! Ez érettségi szint.',
};

export const ExamWordingContext = createContext<ExamWording>(FELVETELI_WORDING);
