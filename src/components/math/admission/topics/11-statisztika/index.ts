import { AdmissionTopic } from '../../types';
import { adatokSubtopic } from './01-adatok-tablazatok';
import { diagramokSubtopic } from './02-diagramok';
import { kozepertekekSubtopic } from './03-kozepertekek';
import { valoszinusegSubtopic } from './04-valoszinuseg';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket.

/** 11. Statisztika és valószínűség – a tartalmi térkép: README.md */
export const statisztikaTopic: AdmissionTopic = {
  id: 'a-statisztika',
  title: '11. Statisztika és valószínűség',
  icon: '📈',
  color: 'from-indigo-500 to-indigo-600',
  subtopics: [
    adatokSubtopic, // 11.1
    diagramokSubtopic, // 11.2
    kozepertekekSubtopic, // 11.3
    valoszinusegSubtopic, // 11.4
  ],
};
