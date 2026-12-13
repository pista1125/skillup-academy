import type { GraduationTopic } from '../../types';
import { terelemekSubtopic } from './01-terelemek';
import { hasabHengerSubtopic } from './02-hasab-henger';
import { gulaKupSubtopic } from './03-gula-kup';
import { gombOsszetettTestekSubtopic } from './04-gomb-osszetett-testek';

/** 14. Térgeometria */
export const tergeometriaTopic: GraduationTopic = {
  id: 'e-t14-tergeometria',
  title: '14. Térgeometria',
  icon: '🧊',
  block: 'geometria',
  subtopics: [
    terelemekSubtopic,
    hasabHengerSubtopic,
    gulaKupSubtopic,
    gombOsszetettTestekSubtopic,
  ],
};
