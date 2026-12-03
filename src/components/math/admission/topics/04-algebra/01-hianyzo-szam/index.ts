import { comingSoonSubtopic } from '../../../types';

/**
 * 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke – HAMAROSAN: még tartalom nélkül, a menüben „Hamarosan” címkével látszik.
 * Ha elkészül: theory.tsx, examples.tsx, figures.tsx, quiz/negyedik|hatodik|nyolcadik.tsx
 * (minta: 01-gondolkodasi-modszerek/03-osszeszamolas/), és a comingSoonSubtopic helyett teljes AdmissionSubtopicContent.
 */
export const hianyzoSzamSubtopic = comingSoonSubtopic({
  id: 'a-alg-hianyzo-szam',
  title: 'Hiányzó szám, nyitott mondatok, alakzatok értéke',
  shortTitle: 'Hiányzó szám, alakzatok értéke',
  levels: ['8-osztaly', '6-osztaly'],
  requirements8th: 'Hiányzó szám keresése (☐ + 7 = 15, 4 · ☐ = 36), műveletek megfordítása, „alakzatok értéke” rejtvények, számpiramis, keresztrejtvény-tábla.',
  requirements6th: 'Nyitott mondatok és alakzatrejtvények több ismeretlennel, a megoldás ellenőrzése visszahelyettesítéssel, az egyenlet előkészítése.',
  requirements9th: '',
});
