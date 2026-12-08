import type { GraduationTopic } from '../../types';
import { geometriaiAlapfogalmakSubtopic } from './01-geometriai-alapfogalmak';
import { haromszogekSubtopic } from './02-haromszogek';
import { negyszogekSokszogekSubtopic } from './03-negyszogek-sokszogek';
import { korSubtopic } from './04-kor';
import { egybevagosagSubtopic } from './05-egybevagosag';
import { hasonlosagSubtopic } from './06-hasonlosag';
import { keruletTeruletSubtopic } from './07-kerulet-terulet';

/** 11. Síkgeometria */
export const sikgeometriaTopic: GraduationTopic = {
  id: 'e-t11-sikgeometria',
  title: '11. Síkgeometria',
  icon: '📏',
  block: 'geometria',
  subtopics: [
    geometriaiAlapfogalmakSubtopic, // 11.1
    haromszogekSubtopic, // 11.2
    negyszogekSokszogekSubtopic, // 11.3
    korSubtopic, // 11.4
    egybevagosagSubtopic, // 11.5
    hasonlosagSubtopic, // 11.6
    keruletTeruletSubtopic, // 11.7
  ],
};
