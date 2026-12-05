import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 16. Valószínűség-számítás */
export const valoszinusegTopic: GraduationTopic = {
  id: 'e-t16-valoszinuseg',
  title: '16. Valószínűség-számítás',
  icon: '🎲',
  block: 'statisztika',
  subtopics: [
    cs({
      id: 'e-klasszikus-valoszinuseg',
      title: 'Klasszikus valószínűség',
      requirementsKozep:
        'Véletlen esemény, eseménytér, relatív gyakoriság; a klasszikus valószínűségi modell (kedvező / összes) kombinatorikai összeszámlálással.',
      requirementsEmelt: 'A középszint anyaga, továbbá elemi események és a valószínűség axiómái, összetett kombinatorikus modellek.',
    }),
    cs({
      id: 'e-esemenyek',
      title: 'Események, komplementer, függetlenség',
      shortTitle: 'Események',
      requirementsKozep:
        'Ellentett (komplementer) esemény, „legalább egy” típusú feladatok, egymást kizáró események, független események valószínűségének szorzata egyszerű esetekben.',
      requirementsEmelt: 'A középszint anyaga, továbbá események összege és szorzata, feltételes valószínűség definíciója és alkalmazása.',
    }),
    cs({
      id: 'e-binomialis-eloszlas',
      title: 'Visszatevéses és visszatevés nélküli mintavétel',
      shortTitle: 'Mintavétel, binomiális eloszlás',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'Visszatevéses mintavétel (binomiális eloszlás) és visszatevés nélküli mintavétel (hipergeometrikus eloszlás) képlete és alkalmazása; 2024 óta csak emelt szinten.',
    }),
    cs({
      id: 'e-varhato-ertek-geometriai',
      title: 'Várható érték, geometriai valószínűség',
      shortTitle: 'Várható érték',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'Valószínűségi változó, eloszlás, várható érték (játékok, nyeremény „megéri-e”), geometriai valószínűség hossz- és területarányokkal.',
    }),
  ],
};
