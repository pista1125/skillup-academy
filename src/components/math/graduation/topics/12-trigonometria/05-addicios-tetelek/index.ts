import type { GraduationSubtopic } from '../../../types';
import { addiciosTetelekTheory } from './theory';
import { addiciosTetelekExamples } from './examples';
import { addiciosTetelekQuizEmelt } from './quiz/emelt';

/** 12.5 Addíciós tételek (kizárólag emelt szint). */
export const addiciosTetelekSubtopic: GraduationSubtopic = {
  id: 'e-addicios-tetelek',
  title: 'Addíciós tételek',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'sin(α + β), cos(α + β), tg(α + β), valamint sin 2α, cos 2α, tg 2α képletei és alkalmazásuk egyenletekben, kifejezések átalakításában.',
  lesson: addiciosTetelekTheory,
  workedExamples: addiciosTetelekExamples,
  practiceQuiz: { emelt: addiciosTetelekQuizEmelt },
};
