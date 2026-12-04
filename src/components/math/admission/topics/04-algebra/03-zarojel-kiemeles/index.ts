import type { AdmissionSubtopicContent } from '../../../types';
import { zarojelTheory } from './theory';
import { zarojelExamples } from './examples';
import { zarojelQuizNyolcadik } from './quiz/nyolcadik';

/** 4.3 Zárójelfelbontás és kiemelés (csak 8. osztályosoknak: '9-osztaly'): előjelek, disztributivitás, egymásba ágyazott zárójelek, kiemelés és törtek egyszerűsítése. */
export const zarojelSubtopic: AdmissionSubtopicContent = {
  id: 'a-alg-zarojel',
  title: 'Zárójelfelbontás és kiemelés',
  shortTitle: 'Zárójelfelbontás, kiemelés',
  level: 0,
  levels: ['9-osztaly'],
  requirements8th: '',
  requirements6th: '',
  requirements9th:
    'Zárójel felbontása szorzásnál és negatív előjel előtt, egymásba ágyazott zárójelek, kiemelés közös tényezővel, kifejezések és algebrai törtek egyszerűsítése.',
  lesson: zarojelTheory,
  workedExamples: zarojelExamples,
  practiceQuiz: {
    '9-osztaly': zarojelQuizNyolcadik,
  },
};
