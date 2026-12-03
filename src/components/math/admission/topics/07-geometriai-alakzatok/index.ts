import { AdmissionTopic } from '../../types';
import { alapfogalmakSubtopic } from './01-alapfogalmak';
import { szogekSubtopic } from './02-szogek';
import { haromszogekSubtopic } from './03-haromszogek';
import { negyszogekSubtopic } from './04-negyszogek-sokszogek';
import { korSubtopic } from './05-kor';
import { szogszamitasSubtopic } from './06-szogszamitas';
import { pitagoraszSubtopic } from './07-pitagorasz';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket.

/** 7. Geometriai alakzatok – a tartalmi térkép: README.md */
export const geometriaTopic: AdmissionTopic = {
  id: 'a-geometria',
  title: '7. Geometriai alakzatok',
  icon: '📐',
  color: 'from-rose-500 to-rose-600',
  subtopics: [
    alapfogalmakSubtopic, // 7.1
    szogekSubtopic, // 7.2
    haromszogekSubtopic, // 7.3
    negyszogekSubtopic, // 7.4
    korSubtopic, // 7.5
    szogszamitasSubtopic, // 7.6
    pitagoraszSubtopic, // 7.7
  ],
};
