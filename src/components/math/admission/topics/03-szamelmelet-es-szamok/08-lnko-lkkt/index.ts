import type { AdmissionSubtopicContent } from '../../../types';
import { lnkoLkktTheory } from './theory';
import { lnkoLkktExamples } from './examples';
import { lnkoLkktQuizHatodik } from './quiz/hatodik';
import { lnkoLkktQuizNyolcadik } from './quiz/nyolcadik';

/** 3.8 Legnagyobb közös osztó és legkisebb közös többszörös: közös osztók/többszörösök, prímtényezős módszer, relatív prímek, szorzattétel, törtek és szöveges feladatok. */
export const lnkoLkktSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-lnko-lkkt',
  title: 'Legnagyobb közös osztó és legkisebb közös többszörös',
  shortTitle: 'LNKO és LKKT',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'Közös osztók és közös többszörösök, a legnagyobb közös osztó és a legkisebb közös többszörös felsorolással és felbontással, szöveges feladatok.',
  requirements9th:
    'LNKO és LKKT prímtényezős felbontással, szöveges feladatok (csempézés, egyszerre induló járatok, csomagolás), kapcsolat a törtek közös nevezőjével.',
  lesson: lnkoLkktTheory,
  workedExamples: lnkoLkktExamples,
  practiceQuiz: {
    '6-osztaly': lnkoLkktQuizHatodik,
    '9-osztaly': lnkoLkktQuizNyolcadik,
  },
};
