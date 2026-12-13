import type { GraduationSubtopic } from '../../../types';
import { parabolaTheory } from './theory';
import { parabolaExamples } from './examples';
import { parabolaQuizEmelt } from './quiz/emelt';

/** 13.5 A parabola (kizárólag emelt szint). */
export const parabolaSubtopic: GraduationSubtopic = {
  id: 'e-parabola',
  title: 'A parabola',
  levels: ['emelt'],
  requirementsKozep: '',
  requirementsEmelt:
    'A parabola mint ponthalmaz (fókusz, vezéregyenes), az y tengellyel párhuzamos tengelyű parabola egyenlete, parabola és egyenes kölcsönös helyzete.',
  lesson: parabolaTheory,
  workedExamples: parabolaExamples,
  practiceQuiz: { emelt: parabolaQuizEmelt },
};
