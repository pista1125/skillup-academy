import type { GraduationSubtopic } from '../../../types';
import { hitelMegtakaritasTheory } from './theory';
import { hitelMegtakaritasExamples } from './examples';
import { hitelMegtakaritasQuizKozep } from './quiz/kozep';
import { hitelMegtakaritasQuizEmelt } from './quiz/emelt';

/** 7.4 Megtakarítás, hitel, törlesztés – 2024 óta középszinten is kötelező pénzügyi modellek. */
export const hitelMegtakaritasSubtopic: GraduationSubtopic = {
  id: 'e-hitel-megtakaritas',
  title: 'Megtakarítás, hitel, törlesztés',
  shortTitle: 'Hitel, megtakarítás',
  requirementsKozep:
    'Rendszeres befizetés (gyűjtőjáradék), hiteltörlesztés, befektetési és hitelfelvételi lehetőségek összehasonlítása és kockázataik (2024 óta középszinten is) — a mértani sorozat összegképletével.',
  requirementsEmelt:
    'A középszint anyaga, összetettebb pénzügyi döntési helyzetekben (THM jellegű összehasonlítás, törlesztési terv).',
  lesson: hitelMegtakaritasTheory,
  workedExamples: hitelMegtakaritasExamples,
  practiceQuiz: { kozep: hitelMegtakaritasQuizKozep, emelt: hitelMegtakaritasQuizEmelt },
};
