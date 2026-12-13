import type { GraduationTopic } from '../../types';
import { klasszikusValoszinusegSubtopic } from './01-klasszikus-valoszinuseg';
import { esemenyekSubtopic } from './02-esemenyek';
import { binomialisEloszlasSubtopic } from './03-binomialis-eloszlas';
import { varhatoErtekGeometriaiSubtopic } from './04-varhato-ertek-geometriai';

/** 16. Valószínűség-számítás */
export const valoszinusegTopic: GraduationTopic = {
  id: 'e-t16-valoszinuseg',
  title: '16. Valószínűség-számítás',
  icon: '🎲',
  block: 'statisztika',
  subtopics: [
    klasszikusValoszinusegSubtopic,
    esemenyekSubtopic,
    binomialisEloszlasSubtopic,
    varhatoErtekGeometriaiSubtopic,
  ],
};
