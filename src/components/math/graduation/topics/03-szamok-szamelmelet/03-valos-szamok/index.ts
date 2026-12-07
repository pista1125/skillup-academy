import type { GraduationSubtopic } from '../../../types';
import { valosSzamokTheory } from './theory';
import { valosSzamokExamples } from './examples';
import { valosSzamokQuizKozep } from './quiz/kozep';
import { valosSzamokQuizEmelt } from './quiz/emelt';

/** 3.3 Racionális és irracionális számok, abszolútérték. */
export const valosSzamokSubtopic: GraduationSubtopic = {
  id: 'e-valos-szamok',
  title: 'Racionális és irracionális számok, abszolútérték',
  shortTitle: 'Valós számok, abszolútérték',
  requirementsKozep:
    'Racionális szám tört és tizedes tört alakja (véges, végtelen szakaszos), irracionális számok példái, valós számok a számegyenesen, abszolútérték és jelentése (távolság a számegyenesen).',
  requirementsEmelt:
    'A középszint anyaga, továbbá szakaszos tizedes tört átírása tört alakba, a √2 irracionalitásának bizonyítása, műveletek racionális és irracionális számokkal.',
  lesson: valosSzamokTheory,
  workedExamples: valosSzamokExamples,
  practiceQuiz: { kozep: valosSzamokQuizKozep, emelt: valosSzamokQuizEmelt },
};
