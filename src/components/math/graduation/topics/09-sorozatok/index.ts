import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 9. Sorozatok */
export const sorozatokTopic: GraduationTopic = {
  id: 'e-t09-sorozatok',
  title: '9. Sorozatok',
  icon: '🔗',
  block: 'fuggvenyek',
  subtopics: [
    cs({
      id: 'e-sorozat-fogalma',
      title: 'A sorozat fogalma és megadása',
      shortTitle: 'Sorozatok megadása',
      requirementsKozep: 'A sorozat mint függvény, megadás képlettel és rekurzióval, tagok kiszámítása, monotonitás egyszerű esetekben.',
      requirementsEmelt: 'A középszint anyaga, továbbá korlátosság, monotonitás bizonyítása, rekurzív sorozatok vizsgálata.',
    }),
    cs({
      id: 'e-szamtani-sorozat',
      title: 'Számtani sorozat',
      requirementsKozep: 'Differencia, az n-edik tag és az első n tag összegének képlete, alkalmazásuk szöveges feladatokban.',
      requirementsEmelt: 'A középszint anyaga, továbbá a képletek bizonyítása, összetettebb feladatok paraméterekkel.',
    }),
    cs({
      id: 'e-mertani-sorozat',
      title: 'Mértani sorozat',
      requirementsKozep: 'Hányados, az n-edik tag és az első n tag összegének képlete, alkalmazásuk (növekedés, csökkenés).',
      requirementsEmelt: 'A középszint anyaga, továbbá a képletek bizonyítása, összetettebb feladatok.',
    }),
    cs({
      id: 'e-vegyes-sorozatok',
      title: 'Számtani és mértani sorozat együtt',
      shortTitle: 'Vegyes sorozatfeladatok',
      requirementsKozep: 'Feladatok, amelyekben ugyanazok a számok számtani és mértani sorozatot is alkotnak; egyenletrendszer a tagokra.',
      requirementsEmelt: 'A középszint anyaga, nehezebb, több feltételes feladatokban.',
    }),
    cs({
      id: 'e-vegtelen-mertani-sor',
      title: 'Sorozat határértéke, végtelen mértani sor',
      shortTitle: 'Határérték, végtelen sor',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'Konvergens és divergens sorozat, határérték szemléletesen és definícióval, a végtelen mértani sor összege, alkalmazás (szakaszos tizedes tört, geometriai feladatok).',
    }),
  ],
};
