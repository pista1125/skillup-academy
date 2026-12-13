import type { GraduationTopic } from '../../types';
import { adatokDiagramokSubtopic } from './01-adatok-diagramok';
import { kozepertekekSzorasSubtopic } from './02-kozepertekek-szoras';
import { statisztikaiElemzesSubtopic } from './03-statisztikai-elemzes';

/** 15. Statisztika */
export const statisztikaTopic: GraduationTopic = {
  id: 'e-t15-statisztika',
  title: '15. Statisztika',
  icon: '📊',
  block: 'statisztika',
  subtopics: [
    adatokDiagramokSubtopic,
    kozepertekekSzorasSubtopic,
    statisztikaiElemzesSubtopic,
  ],
};
