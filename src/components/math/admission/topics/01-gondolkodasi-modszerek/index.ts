import { AdmissionTopic } from '../../types';
import { halmazokSubtopic } from './01-halmazok';
import { allitasokSubtopic } from './02-allitasok';
import { osszeszamolasSubtopic } from './03-osszeszamolas';
import { sorrendekSubtopic } from './04-sorrendek-kivalasztas';
import { sorozatokSubtopic } from './05-sorozatok-szabalyok';
import { szovegesSubtopic } from './06-szoveges-strategiak';

/** 1. Gondolkodási módszerek, logika, kombinatorika – a tartalmi térkép: README.md */
export const gondolkodasiTopic: AdmissionTopic = {
  id: 'a-logic-comb',
  title: '1. Gondolkodási módszerek, logika, kombinatorika',
  icon: '💡',
  color: 'from-purple-500 to-indigo-600',
  subtopics: [
    halmazokSubtopic, // 1.1
    allitasokSubtopic, // 1.2
    osszeszamolasSubtopic, // 1.3
    sorrendekSubtopic, // 1.4
    sorozatokSubtopic, // 1.5
    szovegesSubtopic, // 1.6
  ],
};
