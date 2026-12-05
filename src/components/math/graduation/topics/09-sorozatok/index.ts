import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';
import { szamtaniSorozatSubtopic } from './02-szamtani-sorozat';
import { mertaniSorozatSubtopic } from './03-mertani-sorozat';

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
    szamtaniSorozatSubtopic, // 9.2
    mertaniSorozatSubtopic, // 9.3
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
