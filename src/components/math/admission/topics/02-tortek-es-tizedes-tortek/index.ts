import { AdmissionTopic } from '../../types';
import { ertelmezesSubtopic } from './01-ertelmezes';
import { bovitesSubtopic } from './02-bovites-egyszerusites';
import { osszehasonlitasSubtopic } from './03-osszehasonlitas';
import { osszeadasKivonasSubtopic } from './04-osszeadas-kivonas';
import { szorzasOsztasSubtopic } from './05-szorzas-osztas';
import { tortreszSubtopic } from './06-tortresz';
import { tizedesSubtopic } from './07-tizedes-tortek';
import { atvaltasSubtopic } from './08-atvaltas';
import { osszetettSubtopic } from './09-negativ-osszetett';

// A régi, egyben lévő törtlecke (`00-osszefoglalo/`) már nincs a menüben: ebből készülnek a 2.2–2.9 altémák.

/** 2. Törtek és tizedes törtek – a tartalmi térkép: README.md */
export const tortekTopic: AdmissionTopic = {
  id: 'a-fractions',
  title: '2. Törtek és tizedes törtek',
  icon: '🍕',
  color: 'from-fuchsia-500 to-pink-600',
  subtopics: [
    ertelmezesSubtopic, // 2.1
    bovitesSubtopic, // 2.2
    osszehasonlitasSubtopic, // 2.3
    osszeadasKivonasSubtopic, // 2.4
    szorzasOsztasSubtopic, // 2.5
    tortreszSubtopic, // 2.6
    tizedesSubtopic, // 2.7
    atvaltasSubtopic, // 2.8
    osszetettSubtopic, // 2.9
  ],
};
