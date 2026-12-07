import type { GraduationSubtopic } from '../../../types';
import { logikaTheory } from './theory';
import { logikaExamples } from './examples';
import { logikaQuizKozep } from './quiz/kozep';
import { logikaQuizEmelt } from './quiz/emelt';

/** 1.3 Matematikai logika: állítások, műveletek, kvantorok; emelten megfordítás, szükséges/elégséges feltétel, XOR, azonosságok. */
export const logikaSubtopic: GraduationSubtopic = {
  id: 'e-logika',
  title: 'Állítások, logikai műveletek, kvantorok',
  shortTitle: 'Matematikai logika',
  requirementsKozep:
    'Állítás és tagadása; „és”, „vagy”, „ha…, akkor” (implikáció), „akkor és csak akkor”; „minden” és „van olyan” állítások tagadása. Igazságtáblázat egyszerű esetekben, állítások igazságértékének eldöntése.',
  requirementsEmelt:
    'A középszint anyaga, továbbá állítás megfordítása, a szükséges és az elégséges feltétel (2024 óta csak emelt szinten), a kizáró „vagy”, logikai azonosságok.',
  lesson: logikaTheory,
  workedExamples: logikaExamples,
  practiceQuiz: { kozep: logikaQuizKozep, emelt: logikaQuizEmelt },
};
