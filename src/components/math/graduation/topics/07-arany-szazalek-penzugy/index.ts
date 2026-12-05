import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 7. Arány, százalék, pénzügyek */
export const aranySzazalekTopic: GraduationTopic = {
  id: 'e-t07-arany-szazalek-penzugy',
  title: '7. Arány, százalék, pénzügyek',
  icon: '💰',
  block: 'algebra',
  subtopics: [
    cs({
      id: 'e-aranyossag',
      title: 'Egyenes és fordított arányosság, arányos osztás',
      shortTitle: 'Arányosság',
      requirementsKozep: 'Egyenes és fordított arányosság felismerése és alkalmazása, arány, arányos osztás, méretarány gyakorlati feladatokban.',
      requirementsEmelt: 'A középszint anyaga, összetettebb, több lépéses modellezési feladatokban.',
    }),
    cs({
      id: 'e-szazalekszamitas',
      title: 'Százalékszámítás',
      requirementsKozep:
        'Alap, százalékláb, százalékérték; százalékos növekedés és csökkenés, egymás utáni változások, százalékpont, ÁFA, árengedmény.',
      requirementsEmelt: 'A középszint anyaga, összetett gazdasági szövegkörnyezetben.',
    }),
    cs({
      id: 'e-kamatos-kamat',
      title: 'Kamatos kamat, exponenciális növekedés és csökkenés',
      shortTitle: 'Kamatos kamat',
      requirementsKozep:
        'Kamatos kamat képlete, egyenletes százalékos növekedés és csökkenés (népesség, értékcsökkenés, bomlás), az időtartam kiszámítása logaritmussal.',
      requirementsEmelt: 'A középszint anyaga, továbbá exponenciális folyamatok modellezése és összehasonlítása.',
    }),
    cs({
      id: 'e-hitel-megtakaritas',
      title: 'Megtakarítás, hitel, törlesztés',
      shortTitle: 'Hitel, megtakarítás',
      requirementsKozep:
        'Rendszeres befizetés (gyűjtőjáradék), hiteltörlesztés, befektetési és hitelfelvételi lehetőségek összehasonlítása és kockázataik (2024 óta középszinten is) — a mértani sorozat összegképletével.',
      requirementsEmelt: 'A középszint anyaga, összetettebb pénzügyi döntési helyzetekben (THM jellegű összehasonlítás, törlesztési terv).',
    }),
  ],
};
