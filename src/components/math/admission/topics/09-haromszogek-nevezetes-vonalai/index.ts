import { AdmissionTopic } from '../../types';
import { felezoMerolegesSubtopic } from './01-szakaszfelezo-meroleges';
import { szogfelezoSubtopic } from './02-szogfelezo';
import { magassagSubtopic } from './03-magassagvonal';
import { sulyvonalSubtopic } from './04-sulyvonal';
import { kozepvonalSubtopic } from './05-kozepvonal';
import { kulonlegesSubtopic } from './06-kulonleges-haromszogek';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket. A 4. osztályosoknak nincs altémája, ezért náluk a témakör rejtett.

/** 9. Háromszögek nevezetes vonalai – a tartalmi térkép: README.md */
export const haromszogVonalaiTopic: AdmissionTopic = {
  id: 'a-haromszog-vonalai',
  title: '9. Háromszögek nevezetes vonalai',
  icon: '🔺',
  color: 'from-orange-500 to-orange-600',
  subtopics: [
    felezoMerolegesSubtopic, // 9.1
    szogfelezoSubtopic, // 9.2
    magassagSubtopic, // 9.3
    sulyvonalSubtopic, // 9.4
    kozepvonalSubtopic, // 9.5
    kulonlegesSubtopic, // 9.6
  ],
};
