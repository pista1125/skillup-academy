import type { GraduationTopic } from '../../types';
import { halmazmuveletekSubtopic } from './01-halmazmuveletek';
import { szamhalmazokIntervallumokSubtopic } from './02-szamhalmazok-intervallumok';
import { logikaSubtopic } from './03-logika';
import { bizonyitasSubtopic } from './04-bizonyitas';

/** 1. Halmazok és logika */
export const halmazokLogikaTopic: GraduationTopic = {
  id: 'e-t01-halmazok-logika',
  title: '1. Halmazok és logika',
  icon: '🔵',
  block: 'gondolkodas',
  subtopics: [
    halmazmuveletekSubtopic, // 1.1
    szamhalmazokIntervallumokSubtopic, // 1.2
    logikaSubtopic, // 1.3
    bizonyitasSubtopic, // 1.4
  ],
};
