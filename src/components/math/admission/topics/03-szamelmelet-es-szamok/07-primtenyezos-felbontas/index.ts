import type { AdmissionSubtopicContent } from '../../../types';
import { felbontasTheory } from './theory';
import { felbontasExamples } from './examples';
import { felbontasQuizHatodik } from './quiz/hatodik';
import { felbontasQuizNyolcadik } from './quiz/nyolcadik';

/** 3.7 Prímtényezős felbontás: osztólétra, faktorfa, kanonikus hatványalak, oszthatóság, osztók száma, négyzet- és köbszámok, záró nullák. */
export const felbontasSubtopic: AdmissionSubtopicContent = {
  id: 'a-num-felbontas',
  title: 'Prímtényezős felbontás',
  shortTitle: 'Prímtényezős felbontás',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A számelmélet alaptétele, számok felbontása prímszámok szorzatára (osztólétra, faktorfa), a felbontás leolvasása, oszthatóság eldöntése és kiegészítés négyzetszámmá.',
  requirements9th:
    'Prímtényezős felbontás kanonikus hatványalakban, az osztók száma, oszthatóság és hányados leolvasása a felbontásból, kiegészítés négyzet- és köbszámmá, szorzat végén lévő nullák száma.',
  lesson: felbontasTheory,
  workedExamples: felbontasExamples,
  practiceQuiz: {
    '6-osztaly': felbontasQuizHatodik,
    '9-osztaly': felbontasQuizNyolcadik,
  },
};
