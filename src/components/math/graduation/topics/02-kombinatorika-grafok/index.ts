import type { GraduationTopic } from '../../types';
import { osszeszamlalasSubtopic } from './01-osszeszamlalas';
import { permutacioVariacioSubtopic } from './02-permutacio-variacio';
import { kombinacioSubtopic } from './03-kombinacio';
import { grafokSubtopic } from './04-grafok';
import { grafBizonyitasokSubtopic } from './05-graf-bizonyitasok';

/** 2. Kombinatorika és gráfok */
export const kombinatorikaGrafokTopic: GraduationTopic = {
  id: 'e-t02-kombinatorika-grafok',
  title: '2. Kombinatorika és gráfok',
  icon: '🔀',
  block: 'gondolkodas',
  subtopics: [
    osszeszamlalasSubtopic, // 2.1
    permutacioVariacioSubtopic, // 2.2
    kombinacioSubtopic, // 2.3
    grafokSubtopic, // 2.4
    grafBizonyitasokSubtopic, // 2.5 (csak emelt)
  ],
};
