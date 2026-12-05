import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 3. Számok és számelmélet */
export const szamokSzamelmeletTopic: GraduationTopic = {
  id: 'e-t03-szamok-szamelmelet',
  title: '3. Számok és számelmélet',
  icon: '🔢',
  block: 'algebra',
  subtopics: [
    cs({
      id: 'e-oszthatosag',
      title: 'Oszthatóság, prímek, LNKO és LKKT',
      shortTitle: 'Oszthatóság, LNKO, LKKT',
      requirementsKozep:
        'Osztó, többszörös, oszthatósági szabályok; prímszám, összetett szám, prímtényezős felbontás; legnagyobb közös osztó és legkisebb közös többszörös kiszámítása és alkalmazása szöveges feladatban.',
      requirementsEmelt:
        'A középszint anyaga, továbbá az oszthatóság tulajdonságai és bizonyításuk, maradékos osztás, a számelmélet alaptétele, a prímek végtelen sokasága (bizonyítással), osztók száma.',
    }),
    cs({
      id: 'e-szamrendszerek',
      title: 'Számrendszerek',
      requirementsKozep: 'Helyiértékes írásmód, átváltás 10-es és 2-es (más alapú) számrendszerek között.',
      requirementsEmelt: 'A középszint anyaga, továbbá műveletek és oszthatósági kérdések más alapú számrendszerekben.',
    }),
    cs({
      id: 'e-valos-szamok',
      title: 'Racionális és irracionális számok, abszolútérték',
      shortTitle: 'Valós számok, abszolútérték',
      requirementsKozep:
        'Racionális szám tört és tizedes tört alakja (véges, végtelen szakaszos), irracionális számok példái, valós számok a számegyenesen, abszolútérték és jelentése (távolság a számegyenesen).',
      requirementsEmelt:
        'A középszint anyaga, továbbá szakaszos tizedes tört átírása tört alakba, a √2 irracionalitásának bizonyítása, műveletek racionális és irracionális számokkal.',
    }),
    cs({
      id: 'e-normalalak-kerekites',
      title: 'Normálalak, kerekítés, becslés',
      shortTitle: 'Normálalak, kerekítés',
      requirementsKozep:
        'Számok normálalakja, műveletek normálalakú számokkal számológéppel; kerekítés adott pontosságra, a végeredmény ésszerű kerekítése, nagyságrendi becslés, mértékegységek átváltása.',
      requirementsEmelt: 'A középszint anyaga, továbbá a hibaterjedés szemléletes kezelése közelítő értékekkel számolva.',
    }),
  ],
};
