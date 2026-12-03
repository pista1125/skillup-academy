import { AdmissionTopic } from '../../types';
import { negyzetaloSubtopic } from './01-negyzetalo';
import { koordinataRendszerSubtopic } from './02-koordinata-rendszer';
import { alakzatokKoordSubtopic } from './03-alakzatok-koordinata-rendszerben';
import { grafikonokSubtopic } from './04-hozzarendelesek-grafikonok';
import { linearisSubtopic } from './05-linearis-fuggvenyek';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket.

/** 6. Függvények és koordináta-rendszer – a tartalmi térkép: README.md */
export const fuggvenyekTopic: AdmissionTopic = {
  id: 'a-fuggvenyek',
  title: '6. Függvények és koordináta-rendszer',
  icon: '📈',
  color: 'from-amber-500 to-amber-600',
  subtopics: [
    negyzetaloSubtopic, // 6.1
    koordinataRendszerSubtopic, // 6.2
    alakzatokKoordSubtopic, // 6.3
    grafikonokSubtopic, // 6.4
    linearisSubtopic, // 6.5
  ],
};
