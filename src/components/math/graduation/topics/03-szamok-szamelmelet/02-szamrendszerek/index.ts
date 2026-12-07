import type { GraduationSubtopic } from '../../../types';
import { szamrendszerekTheory } from './theory';
import { szamrendszerekExamples } from './examples';
import { szamrendszerekQuizKozep } from './quiz/kozep';
import { szamrendszerekQuizEmelt } from './quiz/emelt';

/** 3.2 Számrendszerek: helyiértékes írásmód, átváltás 10-es és más alapú rendszerek között; emelten műveletek, oszthatóság és ismeretlen alapú egyenletek. */
export const szamrendszerekSubtopic: GraduationSubtopic = {
  id: 'e-szamrendszerek',
  title: 'Számrendszerek',
  requirementsKozep: 'Helyiértékes írásmód, átváltás 10-es és 2-es (más alapú) számrendszerek között.',
  requirementsEmelt: 'A középszint anyaga, továbbá műveletek és oszthatósági kérdések más alapú számrendszerekben.',
  lesson: szamrendszerekTheory,
  workedExamples: szamrendszerekExamples,
  practiceQuiz: { kozep: szamrendszerekQuizKozep, emelt: szamrendszerekQuizEmelt },
};
