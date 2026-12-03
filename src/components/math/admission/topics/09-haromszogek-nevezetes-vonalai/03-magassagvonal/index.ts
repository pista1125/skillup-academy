import { comingSoonSubtopic } from '../../../types';

/**
 * 9.3 Magasságvonal, magasságpont – HAMAROSAN: még tartalom nélkül, a menüben „Hamarosan” címkével látszik.
 * Ha elkészül: theory.tsx, examples.tsx, figures.tsx, quiz/negyedik|hatodik|nyolcadik.tsx
 * (minta: 01-gondolkodasi-modszerek/03-osszeszamolas/), és a comingSoonSubtopic helyett teljes AdmissionSubtopicContent.
 */
export const magassagSubtopic = comingSoonSubtopic({
  id: 'a-hvon-nevezetes', // a régi „Nevezetes vonalak” azonosítója, a korábbi eredmények miatt
  title: 'Magasságvonal, magasságpont',
  shortTitle: 'Magasságvonal',
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th: 'A háromszög magassága (merőleges a csúcsból a szemközti oldalra), magasság rajzolása, a magasság szerepe a területben.',
  requirements9th: 'A magasságvonalak hegyes-, derék- és tompaszögű háromszögben, a magasságpont helye, magasság és terület kapcsolata.',
});
