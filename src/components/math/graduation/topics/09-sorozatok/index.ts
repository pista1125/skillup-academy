import type { GraduationTopic } from '../../types';
import { sorozatFogalmaSubtopic } from './01-sorozat-fogalma';
import { szamtaniSorozatSubtopic } from './02-szamtani-sorozat';
import { mertaniSorozatSubtopic } from './03-mertani-sorozat';
import { vegyesSorozatokSubtopic } from './04-vegyes-sorozatok';
import { vegtelenMertaniSorSubtopic } from './05-vegtelen-mertani-sor';

/** 9. Sorozatok */
export const sorozatokTopic: GraduationTopic = {
  id: 'e-t09-sorozatok',
  title: '9. Sorozatok',
  icon: '🔗',
  block: 'fuggvenyek',
  subtopics: [
    sorozatFogalmaSubtopic, // 9.1
    szamtaniSorozatSubtopic, // 9.2
    mertaniSorozatSubtopic, // 9.3
    vegyesSorozatokSubtopic, // 9.4
    vegtelenMertaniSorSubtopic, // 9.5
  ],
};
