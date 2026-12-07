import type { GraduationSubtopic } from '../../../types';
import { nevezetesAzonossagokTheory } from './theory';
import { nevezetesAzonossagokExamples } from './examples';
import { nevezetesAzonossagokQuizKozep } from './quiz/kozep';
import { nevezetesAzonossagokQuizEmelt } from './quiz/emelt';

/** 5.2 Nevezetes azonosságok, szorzattá alakítás: (a ± b)², a² − b², kiemelés; emelten köbös azonosságok, aⁿ − bⁿ, teljes négyzetté alakítás, csoportosítás. */
export const nevezetesAzonossagokSubtopic: GraduationSubtopic = {
  id: 'e-nevezetes-azonossagok',
  title: 'Nevezetes azonosságok, szorzattá alakítás',
  shortTitle: 'Nevezetes azonosságok',
  requirementsKozep:
    '(a ± b)², (a + b)(a − b) és alkalmazásuk; szorzattá alakítás kiemeléssel és nevezetes azonosságokkal.',
  requirementsEmelt:
    'A középszint anyaga, továbbá (a ± b)³, a³ ± b³, aⁿ − bⁿ szorzattá alakítása, teljes négyzetté alakítás, csoportosítás.',
  lesson: nevezetesAzonossagokTheory,
  workedExamples: nevezetesAzonossagokExamples,
  practiceQuiz: { kozep: nevezetesAzonossagokQuizKozep, emelt: nevezetesAzonossagokQuizEmelt },
};
