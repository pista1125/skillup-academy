import { AdmissionTopic } from '../../types';
import { helyiertekSubtopic } from './01-szamok-helyiertek';
import { kerekitesSubtopic } from './02-kerekites';
import { muveletekSubtopic } from './03-muveletek';
import { oszthatosagSubtopic } from './04-oszthatosagi-szabalyok';
import { osztoTobbszorosSubtopic } from './05-oszto-tobbszoros';
import { primekSubtopic } from './06-primek';
import { felbontasSubtopic } from './07-primtenyezos-felbontas';
import { lnkoLkktSubtopic } from './08-lnko-lkkt';
import { hatvanyokSubtopic } from './09-hatvanyok';
import { szamrendszerekSubtopic } from './10-szamrendszerek';

/** 3. Számelmélet és számok – a tartalmi térkép: README.md */
export const szamelmeletTopic: AdmissionTopic = {
  id: 'a-numbers',
  title: '3. Számelmélet és számok',
  icon: '🔢',
  color: 'from-blue-500 to-blue-600',
  subtopics: [
    helyiertekSubtopic, // 3.1
    kerekitesSubtopic, // 3.2
    muveletekSubtopic, // 3.3
    oszthatosagSubtopic, // 3.4
    osztoTobbszorosSubtopic, // 3.5
    primekSubtopic, // 3.6
    felbontasSubtopic, // 3.7
    lnkoLkktSubtopic, // 3.8
    hatvanyokSubtopic, // 3.9
    szamrendszerekSubtopic, // 3.10
  ],
};
