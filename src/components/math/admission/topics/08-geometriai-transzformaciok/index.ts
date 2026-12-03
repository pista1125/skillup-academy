import { AdmissionTopic } from '../../types';
import { tengelyesSubtopic } from './01-tengelyes-tukrozes';
import { eltolasSubtopic } from './02-eltolas';
import { kozeppontosSubtopic } from './03-kozeppontos-tukrozes';
import { forgatasSubtopic } from './04-forgatas';
import { egybevagosagSubtopic } from './05-egybevagosag-nagyitas';
import { koordinataTranszfSubtopic } from './06-koordinata-rendszerben';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket.

/** 8. Geometriai transzformációk – a tartalmi térkép: README.md */
export const transzformacioTopic: AdmissionTopic = {
  id: 'a-transzformaciok',
  title: '8. Geometriai transzformációk',
  icon: '🔄',
  color: 'from-cyan-500 to-cyan-600',
  subtopics: [
    tengelyesSubtopic, // 8.1
    eltolasSubtopic, // 8.2
    kozeppontosSubtopic, // 8.3
    forgatasSubtopic, // 8.4
    egybevagosagSubtopic, // 8.5
    koordinataTranszfSubtopic, // 8.6
  ],
};
