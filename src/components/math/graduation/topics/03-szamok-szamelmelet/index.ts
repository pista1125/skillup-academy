import type { GraduationTopic } from '../../types';
import { oszthatosagSubtopic } from './01-oszthatosag';
import { szamrendszerekSubtopic } from './02-szamrendszerek';
import { valosSzamokSubtopic } from './03-valos-szamok';
import { normalalakKerekitesSubtopic } from './04-normalalak-kerekites';

/** 3. Számok és számelmélet */
export const szamokSzamelmeletTopic: GraduationTopic = {
  id: 'e-t03-szamok-szamelmelet',
  title: '3. Számok és számelmélet',
  icon: '🔢',
  block: 'algebra',
  subtopics: [
    oszthatosagSubtopic, // 3.1
    szamrendszerekSubtopic, // 3.2
    valosSzamokSubtopic, // 3.3
    normalalakKerekitesSubtopic, // 3.4
  ],
};
