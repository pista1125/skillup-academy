import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 6. Egyenletek és egyenlőtlenségek */
export const egyenletekTopic: GraduationTopic = {
  id: 'e-t06-egyenletek',
  title: '6. Egyenletek és egyenlőtlenségek',
  icon: '⚖️',
  block: 'algebra',
  subtopics: [
    cs({
      id: 'e-elsofoku-egyenletek',
      title: 'Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok',
      shortTitle: 'Elsőfokú egyenletek',
      requirementsKozep:
        'Elsőfokú egyenletek és egyenlőtlenségek megoldása mérlegelvvel, ellenőrzés; szöveges feladat lefordítása egyenletre (keverés, munka, mozgás, életkor).',
      requirementsEmelt: 'A középszint anyaga, továbbá paraméteres elsőfokú egyenletek és összetettebb modellezési feladatok.',
    }),
    cs({
      id: 'e-egyenletrendszerek',
      title: 'Egyenletrendszerek',
      requirementsKozep: 'Kétismeretlenes lineáris egyenletrendszer megoldása behelyettesítéssel és egyenlő együtthatók módszerével, grafikus jelentése, szöveges feladatok.',
      requirementsEmelt:
        'A középszint anyaga, továbbá egyszerű másodfokú (nemlineáris) egyenletrendszerek (2024 óta csak emelt szinten), háromismeretlenes lineáris rendszerek.',
    }),
    cs({
      id: 'e-masodfoku-egyenlet',
      title: 'Másodfokú egyenlet, Viète-formulák',
      shortTitle: 'Másodfokú egyenlet',
      requirementsKozep:
        'A másodfokú egyenlet megoldóképlete, a diszkrimináns és a megoldások száma, gyöktényezős alak, a gyökök és együtthatók közötti összefüggések (Viète-formulák), szöveges feladatok.',
      requirementsEmelt:
        'A középszint anyaga, továbbá a megoldóképlet levezetése, másodfokúra visszavezethető egyenletek, paraméteres másodfokú egyenletek.',
    }),
    cs({
      id: 'e-masodfoku-egyenlotlenseg',
      title: 'Másodfokú egyenlőtlenségek',
      requirementsKozep: 'Másodfokú egyenlőtlenség megoldása a parabola segítségével (gyökök, nyílásirány), a megoldás megadása intervallummal.',
      requirementsEmelt: 'A középszint anyaga, továbbá törtes (hányados alakú) egyenlőtlenségek és egyenlőtlenségrendszerek előjelvizsgálattal.',
    }),
    cs({
      id: 'e-gyokos-abszolut-egyenletek',
      title: 'Négyzetgyökös és abszolútértékes egyenletek',
      shortTitle: 'Gyökös, abszolútértékes egyenletek',
      requirementsKozep: 'Egyszerű négyzetgyökös egyenletek (értelmezési tartomány, négyzetre emelés, ellenőrzés); |x − a| = b típusú egyenletek.',
      requirementsEmelt: 'A középszint anyaga, továbbá összetettebb gyökös egyenletek és egyszerű abszolútértékes egyenletek esetszétválasztással.',
    }),
    cs({
      id: 'e-exponencialis-egyenletek',
      title: 'Exponenciális egyenletek',
      requirementsKozep: 'Azonos alapra hozás, kiemelés; aˣ = b megoldása logaritmussal (számológéppel); exponenciális folyamatok egyenletei.',
      requirementsEmelt: 'A középszint anyaga, továbbá új ismeretlen bevezetése (másodfokúra visszavezethető), exponenciális egyenlőtlenségek.',
    }),
    cs({
      id: 'e-logaritmusos-egyenletek',
      title: 'Logaritmusos egyenletek',
      requirementsKozep: 'Egyszerű logaritmusos egyenletek a logaritmus definíciója alapján, az értelmezési tartomány figyelembevétele.',
      requirementsEmelt: 'A középszint anyaga, továbbá egyszerű logaritmusos egyenletek az azonosságok alkalmazásával, logaritmusos egyenlőtlenségek.',
    }),
    cs({
      id: 'e-kozepertekek-parameter',
      title: 'Közepek közötti egyenlőtlenségek, paraméteres feladatok',
      shortTitle: 'Közepek, paraméteres feladatok',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'Számtani és mértani közép, a közöttük lévő egyenlőtlenség és bizonyítása, alkalmazása szélsőérték-feladatokban; paraméteres egyenletek és egyenlőtlenségek megoldásainak vizsgálata.',
    }),
  ],
};
