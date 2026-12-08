import type { GraduationSubtopic } from '../../../types';
import { kozepertekekParameterTheory } from './theory';
import { kozepertekekParameterExamples } from './examples';
import { kozepertekekParameterQuizEmelt } from './quiz/emelt';

/** 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok (csak emelt szint). */
export const kozepertekekParameterSubtopic: GraduationSubtopic = {
  id: 'e-kozepertekek-parameter',
  title: 'Közepek közötti egyenlőtlenségek, paraméteres feladatok',
  shortTitle: 'Közepek, paraméteres feladatok',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'Számtani és mértani közép, a közöttük lévő egyenlőtlenség és bizonyítása, alkalmazása szélsőérték-feladatokban; paraméteres egyenletek és egyenlőtlenségek megoldásainak vizsgálata.',
  lesson: kozepertekekParameterTheory,
  workedExamples: kozepertekekParameterExamples,
  practiceQuiz: { emelt: kozepertekekParameterQuizEmelt },
};
