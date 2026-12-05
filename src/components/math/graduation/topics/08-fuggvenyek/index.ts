import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 8. Függvények */
export const fuggvenyekTopic: GraduationTopic = {
  id: 'e-t08-fuggvenyek',
  title: '8. Függvények',
  icon: '📈',
  block: 'fuggvenyek',
  subtopics: [
    cs({
      id: 'e-fuggveny-fogalma',
      title: 'A függvény fogalma, értelmezési tartomány, értékkészlet',
      shortTitle: 'A függvény fogalma',
      requirementsKozep:
        'Függvény mint hozzárendelés, értelmezési tartomány, értékkészlet, helyettesítési érték; függvény megadása képlettel, táblázattal, grafikonnal.',
      requirementsEmelt: 'A középszint anyaga, továbbá a legbővebb értelmezési tartomány meghatározása összetett képletekhez.',
    }),
    cs({
      id: 'e-alapfuggvenyek',
      title: 'Alapfüggvények és grafikonjuk',
      shortTitle: 'Alapfüggvények',
      requirementsKozep:
        'Lineáris, abszolútérték-, másodfokú, négyzetgyök-, fordított arányosság-, exponenciális és logaritmusfüggvény grafikonja és tulajdonságai; grafikonról leolvasás, egyenlet grafikus megoldása.',
      requirementsEmelt: 'A középszint anyaga, továbbá a trigonometrikus függvények és a logaritmusfüggvény részletes vizsgálata.',
    }),
    cs({
      id: 'e-fuggvenytranszformaciok',
      title: 'Függvénytranszformációk',
      requirementsKozep: 'f(x) + c, f(x + c), c·f(x) transzformációk, a hozzárendelési szabály és a grafikon összekapcsolása.',
      requirementsEmelt: 'A középszint anyaga, továbbá f(c·x), −f(x), f(−x), |f(x)| és több transzformáció egymás után.',
    }),
    cs({
      id: 'e-fuggvenyjellemzes',
      title: 'Függvények jellemzése',
      shortTitle: 'Függvényjellemzés',
      requirementsKozep: 'Zérushely, monotonitás, szélsőérték (helye és értéke) leolvasása grafikonról és meghatározása alapfüggvényeknél.',
      requirementsEmelt: 'A középszint anyaga, továbbá paritás, periodicitás, korlátosság, konvexitás; jellemzés indoklással.',
    }),
    cs({
      id: 'e-osszetett-inverz',
      title: 'Összetett és inverz függvény',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'Függvények kompozíciója, az inverz függvény fogalma, létezésének feltétele, grafikonja (tükrözés az y = x egyenesre); 2024 óta csak emelt szinten.',
    }),
  ],
};
