import type { AdmissionSubtopicContent } from '../../../types';
import { kerekitesTheory } from './theory';
import { kerekitesExamples } from './examples';
import { kerekitesQuizNegyedik } from './quiz/negyedik';
import { kerekitesQuizHatodik } from './quiz/hatodik';
import { kerekitesQuizNyolcadik } from './quiz/nyolcadik';

/** 3.2 Kerekítés és becslés: kerekítés helyiértékre, számszomszédok, visszafelé kerekítés (határok), becslés, a helyzet szerinti kerekítés. */
export const kerekitesSubtopic: AdmissionSubtopicContent = {
  // Az azonosító a régi „A kerekítés szabályainak alkalmazása” altémáé, hogy a kvízeredmények megmaradjanak.
  id: 'a-num-kerekites',
  title: 'Kerekítés és becslés',
  shortTitle: 'Kerekítés és becslés',
  level: 0,
  requirements9th:
    'A kerekítés szabályának biztos alkalmazása tetszőleges helyiértékre, egész és tizedes törtekre, negatív számokra is; a kerekített érték határai egyenlőtlenséggel (a legkisebb, legnagyobb lehetséges szám); a lánc- és a köztes kerekítés hibája; becslés nagyságrendre összetett kifejezéseknél; kerekített adatokkal számolt eredmény határai egyszerű esetben.',
  requirements6th:
    'Kerekítés tízesekre, százasokra, ezresekre (milliós számkörben is), tizedes törtek kerekítése egészre, tizedre, századra; visszafelé: mely számok kerekített értéke adott szám (legkisebb, legnagyobb ilyen szám, további feltétellel); becslés a négy alapműveletnél; a helyzet szerinti felfelé/lefelé kerekítés szöveges feladatokban.',
  requirements8th:
    'Kerekítés tízesekre, százasokra, ezresekre a döntő jegy szabályával; tízes és százas számszomszédok; mely számok kerekített értéke adott kerek szám (legkisebb, legnagyobb); számkártyás kérdések kerekítéssel; becslés kerekített számokkal az eredmény ellenőrzésére.',
  lesson: kerekitesTheory,
  workedExamples: kerekitesExamples,
  practiceQuiz: {
    '8-osztaly': kerekitesQuizNegyedik,
    '6-osztaly': kerekitesQuizHatodik,
    '9-osztaly': kerekitesQuizNyolcadik,
  },
};
