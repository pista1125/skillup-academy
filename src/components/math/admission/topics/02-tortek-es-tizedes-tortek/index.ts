import { AdmissionTopic, comingSoonSubtopic } from '../../types';
import { ertelmezesSubtopic } from './01-ertelmezes';

// A régi, egyben lévő törtlecke (`00-osszefoglalo/`) már nincs a menüben: ebből készülnek a 2.2–2.9 altémák.

const FELSO = ['6-osztaly', '9-osztaly'] as const;

/** 2. Törtek és tizedes törtek – a tartalmi térkép: README.md */
export const tortekTopic: AdmissionTopic = {
  id: 'a-fractions',
  title: '2. Törtek és tizedes törtek',
  icon: '🍕',
  color: 'from-fuchsia-500 to-pink-600',
  subtopics: [
    ertelmezesSubtopic, // 2.1
    comingSoonSubtopic({
      id: 'a-frac-bovites',
      title: 'Törtek bővítése és egyszerűsítése',
      shortTitle: 'Bővítés és egyszerűsítés',
      requirements8th: 'Egyenlő törtek felismerése képről (1/2 = 2/4 = 4/8), egyszerű bővítés és egyszerűsítés.',
      requirements6th: 'Bővítés és egyszerűsítés, egyenlő törtek, a tört legegyszerűbb alakja, hiányzó számláló vagy nevező.',
      requirements9th: 'Bővítés és egyszerűsítés biztosan, egyszerűsítés a legnagyobb közös osztóval, egyenlő törtek keresése feltételekkel.',
    }), // 2.2
    comingSoonSubtopic({
      id: 'a-frac-osszehasonlitas',
      title: 'Törtek összehasonlítása és sorba rendezése',
      shortTitle: 'Összehasonlítás és sorba rendezés',
      requirements8th: 'Egyenlő nevezőjű és egyenlő számlálójú törtek összehasonlítása képpel, egységtörtek sorrendje.',
      requirements6th: 'Összehasonlítás közös nevezővel és közös számlálóval, a tört helye a számegyenesen, sorba rendezés, vegyes számok összehasonlítása.',
      requirements9th: 'Összehasonlítás és sorba rendezés (negatív törtekkel is), két tört közé eső törtek, tört és tizedes tört összehasonlítása.',
    }), // 2.3
    comingSoonSubtopic({
      id: 'a-num-tortek', // a régi „Műveletek törtekkel” azonosítója, a korábbi eredmények miatt
      title: 'Törtek összeadása és kivonása',
      shortTitle: 'Összeadás és kivonás',
      requirements8th: 'Egyenlő nevezőjű törtek összeadása és kivonása képpel; mennyi hiányzik az egészhez.',
      requirements6th: 'Összeadás és kivonás közös nevezővel, vegyes számokkal is; szöveges feladatok.',
      requirements9th: 'Összeadás és kivonás tetszőleges nevezőkkel, vegyes számokkal, a felvételi számolási feladatainak típusaiban.',
    }), // 2.4
    comingSoonSubtopic({
      id: 'a-frac-szorzas',
      title: 'Törtek szorzása és osztása',
      shortTitle: 'Szorzás és osztás',
      levels: [...FELSO],
      requirements8th: '',
      requirements6th: 'Tört szorzása és osztása egész számmal, szorzás és osztás törttel, a reciprok, egyszerűsítés szorzás előtt.',
      requirements9th: 'Szorzás és osztás törtekkel és vegyes számokkal, reciprok, egyszerűsítés keresztben, emeletes törtek kiszámítása.',
    }), // 2.5
    comingSoonSubtopic({
      id: 'a-frac-tortresz',
      title: 'Törtrész és visszakövetkeztetés az egészre',
      shortTitle: 'Törtrész, visszafelé az egész',
      requirements8th: 'Egy mennyiség törtrésze (a 24 háromnegyede), fél, negyed, háromnegyed a hétköznapokban: óra, kilogramm, liter, méter.',
      requirements6th: 'Egy mennyiség törtrésze, visszafelé: a részből az egész, a maradék törtrésze, törtrészes szöveges feladatok.',
      requirements9th: 'Törtrész és visszakövetkeztetés, a maradék törtrésze több lépésben, törtrészes szöveges feladatok a felvételi szintjén.',
    }), // 2.6
    comingSoonSubtopic({
      id: 'a-frac-tizedes',
      title: 'Tizedes törtek',
      shortTitle: 'Tizedes törtek',
      levels: [...FELSO],
      requirements8th: '',
      requirements6th: 'A tizedes törtek helyi értéke, összehasonlítása, összeadás, kivonás, szorzás és osztás, szorzás és osztás 10-zel, 100-zal, 1000-rel.',
      requirements9th: 'Biztos számolás tizedes törtekkel, tizedes tört szorzása és osztása tizedes törttel, becslés.',
    }), // 2.7
    comingSoonSubtopic({
      id: 'a-frac-atvaltas',
      title: 'Átváltás, véges és szakaszos tizedes törtek',
      shortTitle: 'Átváltás, szakaszos tizedes törtek',
      levels: [...FELSO],
      requirements8th: '',
      requirements6th: 'Közönséges tört átírása tizedes törtté és vissza egyszerű esetekben (1/2, 1/4, 3/5, 0,75).',
      requirements9th: 'Átváltás mindkét irányba, véges és végtelen szakaszos tizedes törtek, mikor véges egy tört tizedes alakja, szakaszos tizedes tört átírása törtté.',
    }), // 2.8
    comingSoonSubtopic({
      id: 'a-frac-osszetett',
      title: 'Negatív törtek, összetett kifejezések',
      shortTitle: 'Negatív törtek, összetett kifejezések',
      levels: ['9-osztaly'],
      requirements8th: '',
      requirements6th: '',
      requirements9th: 'Műveletek negatív törtekkel, összetett kifejezések a műveleti sorrend szerint, mikor érdemes tört és mikor tizedes tört alakban számolni.',
    }), // 2.9
  ],
};
