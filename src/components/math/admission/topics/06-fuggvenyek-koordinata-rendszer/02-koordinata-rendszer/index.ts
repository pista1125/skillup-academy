import type { AdmissionSubtopicContent } from '../../../types';
import { koordinataRendszerTheory } from './theory';
import { koordinataRendszerExamples } from './examples';
import { koordinataRendszerQuizHatodik } from './quiz/hatodik';
import { koordinataRendszerQuizNyolcadik } from './quiz/nyolcadik';

/** 6.2 A derékszögű koordináta-rendszer, pontok ábrázolása: tengelyek, origó, pontok leolvasása, síknegyedek, tükrözés, távolság és felezőpont. */
export const koordinataRendszerSubtopic: AdmissionSubtopicContent = {
  id: 'a-fug-derékszogust', // a régi altéma azonosítója (ékezettel), a korábbi eredmények miatt
  title: 'A derékszögű koordináta-rendszer, pontok ábrázolása',
  shortTitle: 'Koordináta-rendszer, pontok',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A koordináta-rendszer részei (x- és y-tengely, origó), pontok ábrázolása és leolvasása (negatív és feles koordinátákkal is), pontok a tengelyeken, a négy síknegyed.',
  requirements9th:
    'Pontok ábrázolása és leolvasása, síknegyedek előjelszabálya, a tengelyekre és az origóra szimmetrikus pontok koordinátái, két pont távolsága rácson (vízszintesen és függőlegesen), szakasz felezőpontja.',
  lesson: koordinataRendszerTheory,
  workedExamples: koordinataRendszerExamples,
  practiceQuiz: {
    '6-osztaly': koordinataRendszerQuizHatodik,
    '9-osztaly': koordinataRendszerQuizNyolcadik,
  },
};
