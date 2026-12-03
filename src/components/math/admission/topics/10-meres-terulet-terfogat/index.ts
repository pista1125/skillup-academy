import { AdmissionTopic } from '../../types';
import { mertekegysegekSubtopic } from './01-mertekegysegek';
import { idoSubtopic } from './02-ido';
import { teruletTerfogatMertekSubtopic } from './03-terulet-terfogat-mertekegysegei';
import { keruletTeruletSubtopic } from './04-kerulet-terulet';
import { sikidomokTeruleteSubtopic } from './05-sikidomok-terulete';
import { korKeruleteSubtopic } from './06-kor-kerulete-terulete';
import { testekSubtopic } from './07-testek-halo-nezetek';
import { teglatestSubtopic } from './08-teglatest-kocka';
import { hasabHengerSubtopic } from './09-hasab-henger';

// A régi kvízkérdések (legacyQuizzes.ts) forrásanyagként maradnak, a menü már nem használja őket.

/** 10. Mérés, terület és térfogat – a tartalmi térkép: README.md */
export const meresTopic: AdmissionTopic = {
  id: 'a-meres',
  title: '10. Mérés, terület és térfogat',
  icon: '📐',
  color: 'from-teal-500 to-teal-600',
  subtopics: [
    mertekegysegekSubtopic, // 10.1
    idoSubtopic, // 10.2
    teruletTerfogatMertekSubtopic, // 10.3
    keruletTeruletSubtopic, // 10.4
    sikidomokTeruleteSubtopic, // 10.5
    korKeruleteSubtopic, // 10.6
    testekSubtopic, // 10.7
    teglatestSubtopic, // 10.8
    hasabHengerSubtopic, // 10.9
  ],
};
