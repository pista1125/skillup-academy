import type { GraduationTopic } from '../../types';
import { vektorokSubtopic } from './01-vektorok';
import { pontokTavolsagSubtopic } from './02-pontok-tavolsag';
import { egyenesEgyenleteSubtopic } from './03-egyenes-egyenlete';
import { korEgyenleteSubtopic } from './04-kor-egyenlete';
import { parabolaSubtopic } from './05-parabola';

/** 13. Vektorok és koordinátageometria */
export const koordinataGeometriaTopic: GraduationTopic = {
  id: 'e-t13-koordinatageometria',
  title: '13. Vektorok és koordinátageometria',
  icon: '🧭',
  block: 'geometria',
  subtopics: [
    vektorokSubtopic,
    pontokTavolsagSubtopic,
    egyenesEgyenleteSubtopic,
    korEgyenleteSubtopic,
    parabolaSubtopic,
  ],
};
