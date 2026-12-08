import type { GraduationTopic } from '../../types';
import { aranyossagSubtopic } from './01-aranyossag';
import { szazalekszamitasSubtopic } from './02-szazalekszamitas';
import { kamatosKamatSubtopic } from './03-kamatos-kamat';
import { hitelMegtakaritasSubtopic } from './04-hitel-megtakaritas';

/** 7. Arány, százalék, pénzügyek */
export const aranySzazalekTopic: GraduationTopic = {
  id: 'e-t07-arany-szazalek-penzugy',
  title: '7. Arány, százalék, pénzügyek',
  icon: '💰',
  block: 'algebra',
  subtopics: [
    aranyossagSubtopic, // 7.1
    szazalekszamitasSubtopic, // 7.2
    kamatosKamatSubtopic, // 7.3
    hitelMegtakaritasSubtopic, // 7.4
  ],
};
