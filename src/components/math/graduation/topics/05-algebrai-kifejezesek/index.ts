import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 5. Algebrai kifejezések */
export const algebraiKifejezesekTopic: GraduationTopic = {
  id: 'e-t05-algebrai-kifejezesek',
  title: '5. Algebrai kifejezések',
  icon: '✖️',
  block: 'algebra',
  subtopics: [
    cs({
      id: 'e-betukifejezesek',
      title: 'Műveletek betűkifejezésekkel',
      shortTitle: 'Betűkifejezések',
      requirementsKozep:
        'Egynemű kifejezések összevonása, polinomok szorzása, helyettesítési érték kiszámítása, képletek átrendezése adott változóra (pl. fizikai, geometriai képletek).',
      requirementsEmelt: 'A középszint anyaga, összetettebb átalakításokkal és paraméteres kifejezésekkel.',
    }),
    cs({
      id: 'e-nevezetes-azonossagok',
      title: 'Nevezetes azonosságok, szorzattá alakítás',
      shortTitle: 'Nevezetes azonosságok',
      requirementsKozep:
        '(a ± b)², (a + b)(a − b) és alkalmazásuk; szorzattá alakítás kiemeléssel és nevezetes azonosságokkal.',
      requirementsEmelt:
        'A középszint anyaga, továbbá (a ± b)³, a³ ± b³, aⁿ − bⁿ szorzattá alakítása, teljes négyzetté alakítás, csoportosítás.',
    }),
    cs({
      id: 'e-algebrai-tortek',
      title: 'Algebrai törtek',
      requirementsKozep: 'Algebrai tört egyszerűsítése szorzattá alakítással, az értelmezési tartomány megadása (a nevező nem lehet 0).',
      requirementsEmelt: 'A középszint anyaga, továbbá műveletek algebrai törtekkel (közös nevező), összetett törtes kifejezések egyszerűsítése.',
    }),
  ],
};
