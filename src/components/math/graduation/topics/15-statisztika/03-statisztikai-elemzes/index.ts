import type { GraduationSubtopic } from '../../../types';
import { statisztikaiElemzesTheory } from './theory';
import { statisztikaiElemzesExamples } from './examples';
import { statisztikaiElemzesQuizKozep } from './quiz/kozep';
import { statisztikaiElemzesQuizEmelt } from './quiz/emelt';

/** 15.3 Statisztikai elemzés és manipuláció. */
export const statisztikaiElemzesSubtopic: GraduationSubtopic = {
  id: 'e-statisztikai-elemzes',
  title: 'Statisztikai elemzés és manipuláció',
  shortTitle: 'Statisztikai elemzés',
  levels: ['kozep', 'emelt'],
  requirementsKozep:
    'Adatsorok összehasonlítása, következtetések és azok korlátai, félrevezető ábrázolások (pl. csonkított tengely) felismerése (2024 óta a vizsgán).',
  requirementsEmelt:
    'A középszint anyaga, továbbá nagy adathalmazok jellemzése, mintavétel és reprezentativitás, grafikus manipulációk elemzése.',
  lesson: statisztikaiElemzesTheory,
  workedExamples: statisztikaiElemzesExamples,
  practiceQuiz: { kozep: statisztikaiElemzesQuizKozep, emelt: statisztikaiElemzesQuizEmelt },
};
