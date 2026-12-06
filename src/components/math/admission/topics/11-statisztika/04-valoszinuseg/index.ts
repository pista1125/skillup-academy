import type { AdmissionSubtopicContent } from '../../../types';
import { valoszinusegTheory } from './theory';
import { valoszinusegExamples } from './examples';
import { valoszinusegQuizHatodik } from './quiz/hatodik';
import { valoszinusegQuizNyolcadik } from './quiz/nyolcadik';

/** 11.4 Valószínűség: esély, gyakoriság, klasszikus valószínűség – 6. és 8. osztályos felvételi anyag. */
export const valoszinusegSubtopic: AdmissionSubtopicContent = {
  id: 'a-stat-valoszinuseg',
  title: 'Valószínűség: esély, gyakoriság, klasszikus valószínűség',
  shortTitle: 'Valószínűség',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Események esélyének összehasonlítása (melyik valószínűbb?), kísérletek és gyakoriság, egyszerű esélyek dobókockával és húzással.',
  requirements9th:
    'Relatív gyakoriság, a klasszikus valószínűség (kedvező esetek / összes eset) kockánál, érménél, húzásnál, összeszámlálással kombinálva.',
  lesson: valoszinusegTheory,
  workedExamples: valoszinusegExamples,
  practiceQuiz: {
    '6-osztaly': valoszinusegQuizHatodik,
    '9-osztaly': valoszinusegQuizNyolcadik,
  },
};
