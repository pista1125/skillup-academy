import type { GraduationTopic } from '../../types';
import { hatvanyozasSubtopic } from './01-hatvanyozas';
import { gyokokSubtopic } from './02-gyokok';
import { logaritmusSubtopic } from './03-logaritmus';

/** 4. Hatvány, gyök, logaritmus */
export const hatvanyGyokLogTopic: GraduationTopic = {
  id: 'e-t04-hatvany-gyok-logaritmus',
  title: '4. Hatvány, gyök, logaritmus',
  icon: '🧮',
  block: 'algebra',
  subtopics: [
    hatvanyozasSubtopic, // 4.1
    gyokokSubtopic, // 4.2
    logaritmusSubtopic, // 4.3
  ],
};
