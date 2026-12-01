import type { AdmissionSubtopicContent } from '../../../types';
import { szovegesTheory } from './theory';
import { szovegesExamples } from './examples';
import { szovegesQuizNegyedik } from './quiz/negyedik';
import { szovegesQuizHatodik } from './quiz/hatodik';
import { szovegesQuizNyolcadik } from './quiz/nyolcadik';

/** 1.6 Szöveges feladatok stratégiái: visszafelé következtetés, szakaszos ábra, táblázat, próbálgatás. */
export const szovegesSubtopic: AdmissionSubtopicContent = {
  id: 'a-logic-szoveges',
  title: 'Szöveges feladatok megoldási stratégiái (visszafelé következtetés, szakaszos ábra, táblázat, próbálgatás)',
  shortTitle: 'Szöveges feladatok stratégiái',
  level: 0,
  requirements9th:
    'Gondolkodást igénylő szöveges feladatok megoldása tervszerűen: visszafelé következtetés összetett lépésekkel és törtrészekkel, szakaszos ábra és az abból felírt egyenlet, rendszeres próbálgatás, logikai táblázat; az eredmény ellenőrzése minden feltétellel és becsléssel.',
  requirements6th:
    'Szöveges feladatok megoldása szakaszos ábrával (törtrészekkel is), visszafelé következtetéssel több lépésben, rendszeres próbálgatással táblázatban (pl. fejek és lábak), logikai táblázattal kizárással; ellenőrzés a szöveg alapján.',
  requirements8th:
    'A szöveges feladat lépései (mit tudunk, mit kérdeznek, terv, ellenőrzés); visszafelé következtetés („gondoltam egy számra”), szakaszos ábra „többel, kevesebbel, -szor annyi” viszonyokra, próbálgatás táblázatban, egyszerű logikai táblázat.',
  lesson: szovegesTheory,
  workedExamples: szovegesExamples,
  practiceQuiz: {
    '8-osztaly': szovegesQuizNegyedik,
    '6-osztaly': szovegesQuizHatodik,
    '9-osztaly': szovegesQuizNyolcadik,
  },
};
