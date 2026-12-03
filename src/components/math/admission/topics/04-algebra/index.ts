import { AdmissionTopic } from '../../types';
import { hianyzoSzamSubtopic } from './01-hianyzo-szam';
import { kifejezesekSubtopic } from './02-kifejezesek';
import { zarojelSubtopic } from './03-zarojel-kiemeles';
import { egyenletekSubtopic } from './04-egyenletek';
import { egyenlotlensegekSubtopic } from './05-egyenlotlensegek';
import { kovetkeztetesSubtopic } from './06-kovetkeztetes';
import { szovegesEgyenlettelSubtopic } from './07-szoveges-egyenlettel';
import { mozgasSubtopic } from './08-mozgasos-feladatok';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket.

/** 4. Algebra és szöveges feladatok – a tartalmi térkép: README.md */
export const algebraTopic: AdmissionTopic = {
  id: 'a-algebra',
  title: '4. Algebra és szöveges feladatok',
  icon: '🔤',
  color: 'from-purple-500 to-purple-600',
  subtopics: [
    hianyzoSzamSubtopic, // 4.1
    kifejezesekSubtopic, // 4.2
    zarojelSubtopic, // 4.3
    egyenletekSubtopic, // 4.4
    egyenlotlensegekSubtopic, // 4.5
    kovetkeztetesSubtopic, // 4.6
    szovegesEgyenlettelSubtopic, // 4.7
    mozgasSubtopic, // 4.8
  ],
};
