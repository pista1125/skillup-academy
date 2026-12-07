import type { GraduationTopic } from '../../types';
import { betukifejezesekSubtopic } from './01-betukifejezesek';
import { nevezetesAzonossagokSubtopic } from './02-nevezetes-azonossagok';
import { algebraiTortekSubtopic } from './03-algebrai-tortek';

/** 5. Algebrai kifejezések */
export const algebraiKifejezesekTopic: GraduationTopic = {
  id: 'e-t05-algebrai-kifejezesek',
  title: '5. Algebrai kifejezések',
  icon: '✖️',
  block: 'algebra',
  subtopics: [
    betukifejezesekSubtopic, // 5.1
    nevezetesAzonossagokSubtopic, // 5.2
    algebraiTortekSubtopic, // 5.3
  ],
};
