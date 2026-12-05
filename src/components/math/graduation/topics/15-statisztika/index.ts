import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 15. Statisztika */
export const statisztikaTopic: GraduationTopic = {
  id: 'e-t15-statisztika',
  title: '15. Statisztika',
  icon: '📊',
  block: 'statisztika',
  subtopics: [
    cs({
      id: 'e-adatok-diagramok',
      title: 'Adatok rendezése és ábrázolása',
      shortTitle: 'Adatok, diagramok',
      requirementsKozep: 'Gyakorisági és relatív gyakorisági táblázat, oszlop-, kör- és vonaldiagram készítése és leolvasása, osztályba sorolt adatok.',
      requirementsEmelt: 'A középszint anyaga, továbbá hisztogram, a megfelelő diagramtípus kiválasztása és indoklása.',
    }),
    cs({
      id: 'e-kozepertekek-szoras',
      title: 'Középértékek és szóródás',
      shortTitle: 'Átlag, medián, szórás',
      requirementsKozep:
        'Átlag, súlyozott átlag, medián, módusz, terjedelem, szórás kiszámítása; hiányzó adat meghatározása adott jellemzőkből; a dobozdiagram leolvasása.',
      requirementsEmelt: 'A középszint anyaga, továbbá kvartilisek, dobozdiagram (sodrófa-diagram) készítése, a jellemzők változása az adatok transzformálásakor.',
    }),
    cs({
      id: 'e-statisztikai-elemzes',
      title: 'Statisztikai elemzés és manipuláció',
      shortTitle: 'Statisztikai elemzés',
      requirementsKozep:
        'Adatsorok összehasonlítása, következtetések és azok korlátai, félrevezető ábrázolások (pl. csonkított tengely) felismerése (2024 óta a vizsgán).',
      requirementsEmelt: 'A középszint anyaga, továbbá nagy adathalmazok jellemzése, mintavétel és reprezentativitás, grafikus manipulációk elemzése.',
    }),
  ],
};
