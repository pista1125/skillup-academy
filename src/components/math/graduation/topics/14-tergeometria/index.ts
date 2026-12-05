import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 14. Térgeometria */
export const tergeometriaTopic: GraduationTopic = {
  id: 'e-t14-tergeometria',
  title: '14. Térgeometria',
  icon: '🧊',
  block: 'geometria',
  subtopics: [
    cs({
      id: 'e-terelemek',
      title: 'Térelemek, szögek és távolságok a térben',
      shortTitle: 'Térelemek',
      requirementsKozep: 'Egyenesek és síkok kölcsönös helyzete, kitérő egyenesek, egyenes és sík hajlásszöge, testátló és lapátló kiszámítása.',
      requirementsEmelt: 'A középszint anyaga, továbbá két sík hajlásszöge, kitérő egyenesek távolsága egyszerű esetekben.',
    }),
    cs({
      id: 'e-hasab-henger',
      title: 'Hasáb és henger',
      requirementsKozep: 'Hasáb (kocka, téglatest) és henger felszíne és térfogata, hálója, gyakorlati feladatok (térfogat–tömeg, űrtartalom).',
      requirementsEmelt: 'A középszint anyaga, összetett testekben és szélsőérték-feladatokban.',
    }),
    cs({
      id: 'e-gula-kup',
      title: 'Gúla, kúp és csonka testek',
      shortTitle: 'Gúla, kúp',
      requirementsKozep: 'Gúla és kúp felszíne és térfogata, a kúp palástjának kiterítése, csonka gúla és csonka kúp.',
      requirementsEmelt: 'A középszint anyaga, továbbá a képletek levezetése, összetett számítások szögfüggvényekkel.',
    }),
    cs({
      id: 'e-gomb-osszetett-testek',
      title: 'Gömb, összetett és hasonló testek',
      shortTitle: 'Gömb, összetett testek',
      requirementsKozep: 'A gömb felszíne és térfogata, összetett testek felszíne és térfogata, hasonló testek felszínének és térfogatának aránya.',
      requirementsEmelt: 'A középszint anyaga, továbbá testek köré írt és beírt gömbje, forgástestek.',
    }),
  ],
};
