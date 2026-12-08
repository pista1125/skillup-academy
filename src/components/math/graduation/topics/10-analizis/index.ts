import type { GraduationTopic } from '../../types';
import { hatarertekFolytonossagSubtopic } from './01-hatarertek-folytonossag';
import { derivalasSubtopic } from './02-derivalas';
import { fuggvenyvizsgalatSubtopic } from './03-fuggvenyvizsgalat';
import { integralasSubtopic } from './04-integralas';

/** 10. Analízis – csak emelt szinten */
export const analizisTopic: GraduationTopic = {
  id: 'e-t10-analizis',
  title: '10. Analízis',
  icon: '∫',
  block: 'fuggvenyek',
  levels: ['emelt'],
  subtopics: [
    hatarertekFolytonossagSubtopic, // 10.1
    derivalasSubtopic, // 10.2
    fuggvenyvizsgalatSubtopic, // 10.3
    integralasSubtopic, // 10.4
  ],
};
