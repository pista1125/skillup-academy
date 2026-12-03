import { comingSoonSubtopic } from '../../../types';

/**
 * 11.3 Középértékek: átlag, medián, módusz, terjedelem – HAMAROSAN: még tartalom nélkül, a menüben „Hamarosan” címkével látszik.
 * Ha elkészül: theory.tsx, examples.tsx, figures.tsx, quiz/negyedik|hatodik|nyolcadik.tsx
 * (minta: 01-gondolkodasi-modszerek/03-osszeszamolas/), és a comingSoonSubtopic helyett teljes AdmissionSubtopicContent.
 */
export const kozepertekekSubtopic = comingSoonSubtopic({
  id: 'a-stat-jellemzok', // a régi „Adatsorok jellemzői” azonosítója, a korábbi eredmények miatt
  title: 'Középértékek: átlag, medián, módusz, terjedelem',
  shortTitle: 'Átlag, medián, módusz',
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'Az átlag kiszámítása és jelentése, átlag diagramról és táblázatból, a módusz (leggyakoribb érték).',
  requirements9th: 'Átlag, medián, módusz és terjedelem, hiányzó adat az átlagból, hogyan változik az átlag egy új adattal, melyik középérték mit mutat.',
});
