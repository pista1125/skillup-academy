import type { GraduationSubtopic } from '../../../types';
import { geometriaiAlapfogalmakTheory } from './theory';
import { geometriaiAlapfogalmakExamples } from './examples';
import { geometriaiAlapfogalmakQuizKozep } from './quiz/kozep';
import { geometriaiAlapfogalmakQuizEmelt } from './quiz/emelt';

/** 11.1 Alapfogalmak, szögek, ponthalmazok: szögfajták, szelőszögek, távolság, nevezetes és összetett ponthalmazok. */
export const geometriaiAlapfogalmakSubtopic: GraduationSubtopic = {
  id: 'e-geometriai-alapfogalmak',
  title: 'Alapfogalmak, szögek, ponthalmazok',
  shortTitle: 'Alapfogalmak, ponthalmazok',
  requirementsKozep:
    'Pont, egyenes, sík, szög fajtái, csúcsszögek, váltószögek; távolság; nevezetes ponthalmazok: kör, szakaszfelező merőleges, szögfelező, párhuzamos egyenespár.',
  requirementsEmelt:
    'A középszint anyaga, továbbá ponthalmazok összetett feltételekkel (pl. két ponttól egyenlő távolságra és adott egyenestől adott távolságra).',
  lesson: geometriaiAlapfogalmakTheory,
  workedExamples: geometriaiAlapfogalmakExamples,
  practiceQuiz: { kozep: geometriaiAlapfogalmakQuizKozep, emelt: geometriaiAlapfogalmakQuizEmelt },
};
