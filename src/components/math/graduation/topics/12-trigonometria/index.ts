import type { GraduationTopic } from '../../types';
import { derekszoguHaromszogSubtopic } from './01-derekszogu-haromszog';
import { egysegkorSubtopic } from './02-egysegkor';
import { szinuszKoszinusztetelSubtopic } from './03-szinusz-koszinusztetel';
import { trigFuggvenyekEgyenletekSubtopic } from './04-trig-fuggvenyek-egyenletek';
import { addiciosTetelekSubtopic } from './05-addicios-tetelek';

/** 12. Trigonometria */
export const trigonometriaTopic: GraduationTopic = {
  id: 'e-t12-trigonometria',
  title: '12. Trigonometria',
  icon: '📐',
  block: 'geometria',
  subtopics: [
    derekszoguHaromszogSubtopic,
    egysegkorSubtopic,
    szinuszKoszinusztetelSubtopic,
    trigFuggvenyekEgyenletekSubtopic,
    addiciosTetelekSubtopic,
  ],
};
