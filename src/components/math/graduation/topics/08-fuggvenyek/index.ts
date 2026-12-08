import type { GraduationTopic } from '../../types';
import { fuggvenyFogalmaSubtopic } from './01-fuggveny-fogalma';
import { alapfuggvenyekSubtopic } from './02-alapfuggvenyek';
import { fuggvenytranszformaciokSubtopic } from './03-fuggvenytranszformaciok';
import { fuggvenyjellemzesSubtopic } from './04-fuggvenyjellemzes';
import { osszetettInverzSubtopic } from './05-osszetett-inverz';

/** 8. Függvények */
export const fuggvenyekTopic: GraduationTopic = {
  id: 'e-t08-fuggvenyek',
  title: '8. Függvények',
  icon: '📈',
  block: 'fuggvenyek',
  subtopics: [
    fuggvenyFogalmaSubtopic, // 8.1
    alapfuggvenyekSubtopic, // 8.2
    fuggvenytranszformaciokSubtopic, // 8.3
    fuggvenyjellemzesSubtopic, // 8.4
    osszetettInverzSubtopic, // 8.5 (csak emelt)
  ],
};
