import { comingSoonSubtopic } from '../../../types';

/**
 * 10.2 Idő: időpont, időtartam – HAMAROSAN: még tartalom nélkül, a menüben „Hamarosan” címkével látszik.
 * Ha elkészül: theory.tsx, examples.tsx, figures.tsx, quiz/negyedik|hatodik|nyolcadik.tsx
 * (minta: 01-gondolkodasi-modszerek/03-osszeszamolas/), és a comingSoonSubtopic helyett teljes AdmissionSubtopicContent.
 */
export const idoSubtopic = comingSoonSubtopic({
  id: 'a-mer-ido',
  title: 'Idő: időpont, időtartam',
  shortTitle: 'Idő: időpont, időtartam',
  requirements8th: 'Óra, perc, másodperc, nap, hét; az óra leolvasása, időtartam kiszámítása (mikor ér oda?), menetrend olvasása.',
  requirements6th: 'Átváltás a 60-as váltószámmal, időtartam éjfélen át, törtrész órából (3/4 óra = 45 perc), menetrendes feladatok.',
  requirements9th: 'Időpontok és időtartamok vegyes alakban és tizedes törtként (1,25 óra), időzónák egyszerű esetben, idő a mozgásos feladatokban.',
});
