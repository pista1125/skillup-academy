import type { GraduationSubtopic } from '../../../types';
import { adatokDiagramokTheory } from './theory';
import { adatokDiagramokExamples } from './examples';
import { adatokDiagramokQuizKozep } from './quiz/kozep';
import { adatokDiagramokQuizEmelt } from './quiz/emelt';

/** 15.1 Adatok rendezése és ábrázolása. */
export const adatokDiagramokSubtopic: GraduationSubtopic = {
  id: 'e-adatok-diagramok',
  title: 'Adatok rendezése és ábrázolása',
  shortTitle: 'Adatok, diagramok',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Gyakorisági és relatív gyakorisági táblázat, oszlop-, kör- és vonaldiagram készítése és leolvasása, osztályba sorolt adatok.',
  requirementsEmelt:
    'A középszint anyaga, továbbá hisztogram, a megfelelő diagramtípus kiválasztása és indoklása.',
  lesson: adatokDiagramokTheory,
  workedExamples: adatokDiagramokExamples,
  practiceQuiz: { kozep: adatokDiagramokQuizKozep, emelt: adatokDiagramokQuizEmelt },
};
