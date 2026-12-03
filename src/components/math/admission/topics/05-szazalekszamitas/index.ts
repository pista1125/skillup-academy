import { AdmissionTopic } from '../../types';
import { aranyossagSubtopic } from './01-aranyossag';
import { aranySubtopic } from './02-arany-aranyos-osztas';
import { meretaranySubtopic } from './03-meretarany';
import { szazalekAlapokSubtopic } from './04-szazalek-alapok';
import { valtozasSubtopic } from './05-szazalekos-valtozas';
import { tobblepesesSubtopic } from './06-tobblepeses-szazalek';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket.

/** 5. Arányosság és százalékszámítás – a tartalmi térkép: README.md */
export const szazalekTopic: AdmissionTopic = {
  id: 'a-szazalek',
  title: '5. Arányosság és százalékszámítás',
  icon: '📊',
  color: 'from-emerald-500 to-emerald-600',
  subtopics: [
    aranyossagSubtopic, // 5.1
    aranySubtopic, // 5.2
    meretaranySubtopic, // 5.3
    szazalekAlapokSubtopic, // 5.4
    valtozasSubtopic, // 5.5
    tobblepesesSubtopic, // 5.6
  ],
};
