import type { AdmissionSubtopicContent } from '../../../types';
import { kovetkeztetesTheory } from './theory';
import { kovetkeztetesExamples } from './examples';
import { kovetkeztetesQuizNegyedik } from './quiz/negyedik';
import { kovetkeztetesQuizHatodik } from './quiz/hatodik';
import { kovetkeztetesQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 4.6 Szöveges feladatok következtetéssel: pénz, vásárlás, életkor (4., 6. és 8. osztályosoknak).
 */
export const kovetkeztetesSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-kovetkeztetes',
  title: 'Szöveges feladatok következtetéssel: pénz, vásárlás, életkor',
  shortTitle: 'Szöveges feladatok következtetéssel',
  level: 0,
  requirements8th:
    'Szöveges feladatok egyenlet nélkül: vásárlás és visszajáró pénz, „legfeljebb hány darab” maradékos osztással, életkorok és állandó korkülönbség, gyűjtögetés, időtartamok számítása; a megoldás ellenőrzése.',
  requirements6th:
    'Többlépéses szöveges feladatok következtetéssel: pénzváltás (tallér–peták) és csere-módszer, egységnyi mennyiségre következtetés, többlépéses vásárlás, életkorok eltolása és aránya.',
  requirements9th:
    'Összetett szöveges feladatok összehasonlító táblázattal és felszorzásos kiküszöböléssel, csere-módszerrel, többszereplős életkor-eltolódással, valamint annak eldöntése, mikor elég a következtetés és mikor érdemes egyenletet felírni.',
  lesson: kovetkeztetesTheory,
  workedExamples: kovetkeztetesExamples,
  practiceQuiz: {
    '8-osztaly': kovetkeztetesQuizNegyedik,
    '6-osztaly': kovetkeztetesQuizHatodik,
    '9-osztaly': kovetkeztetesQuizNyolcadik,
  },
};
