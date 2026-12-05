import type { AdmissionSubtopicContent } from '../../../types';
import { alakzatokKoordTheory } from './theory';
import { alakzatokKoordExamples } from './examples';
import { alakzatokKoordQuizHatodik } from './quiz/hatodik';
import { alakzatokKoordQuizNyolcadik } from './quiz/nyolcadik';

/** 6.3 Alakzatok a koordináta-rendszerben: rácssokszögek, téglalap és négyzet hiányzó csúcsa, L-alakzatok területe és kerülete, valamint 8. osztályban befoglaló téglalapos terület, paralelogramma, rombusz és deltoid. */
export const alakzatokKoordSubtopic: AdmissionSubtopicContent = {
  id: 'a-fug-alakzatok',
  title: 'Alakzatok a koordináta-rendszerben',
  shortTitle: 'Alakzatok a koordináta-rendszerben',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Sokszögek rajzolása megadott csúcsokkal, téglalap és négyzet hiányzó csúcsának meghatározása, tengelypárhuzamos alakzatok (és L-alakzatok) területe és kerülete rácson.',
  requirements9th:
    'Rácssokszög területe befoglaló téglalappal (kiegészítéssel) és darabolással, hiányzó csúcs (téglalap, paralelogramma, rombusz, deltoid), oldalhosszak és alakzattulajdonságok leolvasása a koordinátákból.',
  lesson: alakzatokKoordTheory,
  workedExamples: alakzatokKoordExamples,
  practiceQuiz: {
    '6-osztaly': alakzatokKoordQuizHatodik,
    '9-osztaly': alakzatokKoordQuizNyolcadik,
  },
};
