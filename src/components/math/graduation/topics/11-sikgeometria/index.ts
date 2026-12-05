import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 11. Síkgeometria */
export const sikgeometriaTopic: GraduationTopic = {
  id: 'e-t11-sikgeometria',
  title: '11. Síkgeometria',
  icon: '📏',
  block: 'geometria',
  subtopics: [
    cs({
      id: 'e-geometriai-alapfogalmak',
      title: 'Alapfogalmak, szögek, ponthalmazok',
      shortTitle: 'Alapfogalmak, ponthalmazok',
      requirementsKozep:
        'Pont, egyenes, sík, szög fajtái, csúcsszögek, váltószögek; távolság; nevezetes ponthalmazok: kör, szakaszfelező merőleges, szögfelező, párhuzamos egyenespár.',
      requirementsEmelt: 'A középszint anyaga, továbbá ponthalmazok összetett feltételekkel (pl. két ponttól egyenlő távolságra és adott egyenestől adott távolságra).',
    }),
    cs({
      id: 'e-haromszogek',
      title: 'Háromszögek, Pitagorasz-tétel',
      shortTitle: 'Háromszögek',
      requirementsKozep:
        'Belső és külső szögek, háromszög-egyenlőtlenség, nevezetes vonalak és pontok (magasság, súlyvonal, oldalfelező merőleges, szögfelező), beírt és köré írt kör, Pitagorasz-tétel és megfordítása.',
      requirementsEmelt: 'A középszint anyaga, továbbá a nevezetes pontokra vonatkozó tételek bizonyítása, szögfelezőtétel, Pitagorasz-tétel bizonyítása.',
    }),
    cs({
      id: 'e-negyszogek-sokszogek',
      title: 'Négyszögek és sokszögek',
      shortTitle: 'Négyszögek, sokszögek',
      requirementsKozep:
        'Speciális négyszögek (trapéz, paralelogramma, deltoid, rombusz, téglalap, négyzet) tulajdonságai, sokszögek belső szögeinek összege, átlók száma, szabályos sokszögek.',
      requirementsEmelt: 'A középszint anyaga, továbbá húrnégyszög és érintőnégyszög tétele, bizonyításokkal.',
    }),
    cs({
      id: 'e-kor',
      title: 'Kör: Thalész-tétel, kerületi szög, körcikk',
      shortTitle: 'A kör',
      requirementsKozep:
        'Kör részei, érintő, Thalész-tétel, középponti és kerületi szög, körív hossza, körcikk és körgyűrű területe.',
      requirementsEmelt: 'A középszint anyaga, továbbá a kerületi és középponti szögek tétele bizonyítással, látószögkörív.',
    }),
    cs({
      id: 'e-egybevagosag',
      title: 'Egybevágósági transzformációk, szimmetria',
      shortTitle: 'Egybevágóság',
      requirementsKozep:
        'Tengelyes és középpontos tükrözés, eltolás, elforgatás és tulajdonságaik; tengelyesen és középpontosan szimmetrikus alakzatok; a háromszögek egybevágóságának alapesetei.',
      requirementsEmelt: 'A középszint anyaga, továbbá transzformációk egymás után, egybevágóság alkalmazása bizonyításokban.',
    }),
    cs({
      id: 'e-hasonlosag',
      title: 'Hasonlóság, magasság- és befogótétel',
      shortTitle: 'Hasonlóság',
      requirementsKozep:
        'Középpontos hasonlóság, hasonló háromszögek alapesetei, párhuzamos szelők tétele, hasonló alakzatok kerületének és területének aránya, magasságtétel és befogótétel.',
      requirementsEmelt: 'A középszint anyaga, továbbá a hasonlósági transzformáció definíciója, szakasz adott arányú felosztása, tételek bizonyítása.',
    }),
    cs({
      id: 'e-kerulet-terulet',
      title: 'Síkidomok kerülete és területe',
      shortTitle: 'Kerület, terület',
      requirementsKozep:
        'Háromszög, négyszögek, szabályos sokszögek, kör, körcikk és körgyűrű kerülete és területe; összetett síkidomok felbontással.',
      requirementsEmelt: 'A középszint anyaga, továbbá a területképletek levezetése, területarányok összetett feladatokban.',
    }),
  ],
};
