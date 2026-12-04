import type { AdmissionSubtopicContent } from '../../../types';
import { meretaranyTheory } from './theory';
import { meretaranyExamples } from './examples';
import { meretaranyQuizHatodik } from './quiz/hatodik';
import { meretaranyQuizNyolcadik } from './quiz/nyolcadik';

/** 5.3 Méretarány, térkép: kicsinyítés és nagyítás, hosszúság-átváltás, kétirányú térképszámítás, léptékvonal, alaprajzok, két térkép összehasonlítása és területarány (1 : k²). */
export const meretaranySubtopic: AdmissionSubtopicContent = {
  id: 'a-szaz-meretarany',
  title: 'Méretarány, térkép',
  shortTitle: 'Méretarány, térkép',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A méretarány jelentése (1 : 50 000), kulcsátváltások (100 000 cm = 1 km, 100 cm = 1 m), számítás térképről valóságba és vissza, léptékvonal és egyszerű alaprajzok.',
  requirements9th:
    'Kicsinyítés (1 : M) és nagyítás (M : 1), a méretarány meghatározása, két különböző léptékű térkép összehasonlítása, valamint alaprajzok területaránya (1 : k²).',
  lesson: meretaranyTheory,
  workedExamples: meretaranyExamples,
  practiceQuiz: {
    '6-osztaly': meretaranyQuizHatodik,
    '9-osztaly': meretaranyQuizNyolcadik,
  },
};
