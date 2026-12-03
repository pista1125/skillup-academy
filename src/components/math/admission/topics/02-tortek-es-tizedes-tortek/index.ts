import { AdmissionTopic } from '../../types';
import { ertelmezesSubtopic } from './01-ertelmezes';
import { tortekSubtopic } from './00-osszefoglalo';

/** 2. Törtek és tizedes törtek – a tartalmi térkép: README.md */
export const tortekTopic: AdmissionTopic = {
  id: 'a-fractions',
  title: '2. Törtek és tizedes törtek',
  icon: '🍕',
  color: 'from-fuchsia-500 to-pink-600',
  subtopics: [
    // Átmenetileg a teljes (korábbi 2.4-es) lecke; altémánként szétbontjuk (2.1–2.9, lásd README).
    ertelmezesSubtopic, // 2.1
    tortekSubtopic,
  ],
};
