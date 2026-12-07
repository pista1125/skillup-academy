import type { GraduationSubtopic } from '../../../types';
import { oszthatosagTheory } from './theory';
import { oszthatosagExamples } from './examples';
import { oszthatosagQuizKozep } from './quiz/kozep';
import { oszthatosagQuizEmelt } from './quiz/emelt';

export const oszthatosagSubtopic: GraduationSubtopic = {
  id: 'e-oszthatosag',
  title: 'Oszthatóság, prímek, LNKO és LKKT',
  shortTitle: 'Oszthatóság, LNKO, LKKT',
  requirementsKozep:
    'Osztó, többszörös, oszthatósági szabályok; prímszám, összetett szám, prímtényezős felbontás; legnagyobb közös osztó és legkisebb közös többszörös kiszámítása és alkalmazása szöveges feladatban.',
  requirementsEmelt:
    'A középszint anyaga, továbbá az oszthatóság tulajdonságai és bizonyításuk, maradékos osztás, a számelmélet alaptétele, a prímek végtelen sokasága (bizonyítással), osztók száma.',
  lesson: oszthatosagTheory,
  workedExamples: oszthatosagExamples,
  practiceQuiz: {
    kozep: oszthatosagQuizKozep,
    emelt: oszthatosagQuizEmelt,
  },
};
