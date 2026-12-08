import type { GraduationTopic } from '../../types';
import { elsofokuEgyenletekSubtopic } from './01-elsofoku-egyenletek';
import { egyenletrendszerekSubtopic } from './02-egyenletrendszerek';
import { masodfokuEgyenletSubtopic } from './03-masodfoku-egyenlet';
import { masodfokuEgyenlotlensegSubtopic } from './04-masodfoku-egyenlotlenseg';
import { gyokosAbszolutEgyenletekSubtopic } from './05-gyokos-abszolut-egyenletek';
import { exponencialisEgyenletekSubtopic } from './06-exponencialis-egyenletek';
import { logaritmusosEgyenletekSubtopic } from './07-logaritmusos-egyenletek';
import { kozepertekekParameterSubtopic } from './08-kozepertekek-parameter';

/** 6. Egyenletek és egyenlőtlenségek */
export const egyenletekTopic: GraduationTopic = {
  id: 'e-t06-egyenletek',
  title: '6. Egyenletek és egyenlőtlenségek',
  icon: '⚖️',
  block: 'algebra',
  subtopics: [
    elsofokuEgyenletekSubtopic, // 6.1
    egyenletrendszerekSubtopic, // 6.2
    masodfokuEgyenletSubtopic, // 6.3
    masodfokuEgyenlotlensegSubtopic, // 6.4
    gyokosAbszolutEgyenletekSubtopic, // 6.5
    exponencialisEgyenletekSubtopic, // 6.6
    logaritmusosEgyenletekSubtopic, // 6.7
    kozepertekekParameterSubtopic, // 6.8 (csak emelt)
  ],
};
