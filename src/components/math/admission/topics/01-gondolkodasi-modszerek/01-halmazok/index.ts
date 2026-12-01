import type { AdmissionSubtopicContent } from '../../../types';
import { halmazokTheory } from './theory';
import { halmazokExamples } from './examples';
import { halmazokQuizNegyedik } from './quiz/negyedik';
import { halmazokQuizHatodik } from './quiz/hatodik';
import { halmazokQuizNyolcadik } from './quiz/nyolcadik';

/** 1.1 Halmazok, Venn-diagram, halmazműveletek. */
export const halmazokSubtopic: AdmissionSubtopicContent = {
  id: 'a-logic-halmazok',
  title: 'Halmazok, Venn-diagram, halmazműveletek',
  shortTitle: 'Halmazok és Venn-diagram',
  level: 0,
  requirements9th:
    'Halmaz, elem, részhalmaz, üres halmaz, alaphalmaz, komplementer; a halmazműveletek (metszet, unió, különbség) és jelöléseik (∈, ⊆, ∩, ∪, \\); két halmaz uniójának elemszáma (|A ∪ B| = |A| + |B| − |A ∩ B|); két és három halmazos Venn-diagram kitöltése szöveges adatokból, belülről kifelé.',
  requirements6th:
    'Halmaz, elem, üres halmaz, részhalmaz; metszet, unió, különbség konkrét eseteken, szavakkal és jelöléssel; Venn-diagram kitöltése szöveges információ alapján; a közös rész kétszeres számolásának elkerülése hétköznapi helyzetekben.',
  requirements8th:
    'Dolgok csoportosítása tulajdonság szerint; két halmaz Venn-diagramja; az „és” (közös rész) és a „nem” (a körön kívül) jelentése; elemek beírása a diagramba; adatok leolvasása és összeszámolása a diagramról.',
  lesson: halmazokTheory,
  workedExamples: halmazokExamples,
  practiceQuiz: {
    '8-osztaly': halmazokQuizNegyedik,
    '6-osztaly': halmazokQuizHatodik,
    '9-osztaly': halmazokQuizNyolcadik,
  },
};
