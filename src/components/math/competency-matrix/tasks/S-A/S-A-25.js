export default {
  id: 'S-A-25',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.4',
      thinkingSub: '2.2',
      title: 'Osztálykirándulás — szavazás',
      difficulty: 5,
      scenario: 'A 4.c osztály **28 tanulója** szavazott az osztálykirándulás helyszínéről. A táblázat a kedden leadott **23 szavazatot** mutatja. Szerdán a hiányzó **5 gyerek** is szavazott, és **mind az öten** a **Várra** szavaztak.',
      question: 'Melyik helyszín nyert végül, és hány szavazattal?',
      visual: {
        type: 'frequencyTable',
        caption: 'Keddi szavazatok',
        headers: ['Helyszín', 'Szavazatok'],
        rows: [
          ['Állatkert', 9],
          ['Vár', 6],
          ['Kalandpark', 8]
        ]
      },
      options: [
        'A Vár, 11 szavazattal',
        'Az Állatkert, 9 szavazattal',
        'A Kalandpark, 13 szavazattal',
        'A Vár, 10 szavazattal'
      ],
      answer: 'A Vár, 11 szavazattal',
      keywords: ['gyakorisági táblázat', 'szavazás', 'adatfrissítés'],
      solution: `Adjuk hozzá a szerdai 5 szavazatot a Vár szavazataihoz:

- Állatkert: 9 szavazat
- Vár: 6 + 5 = **11 szavazat**
- Kalandpark: 8 szavazat

Összesen 9 + 11 + 8 = 28 szavazat. A legtöbbet **a Vár** kapta, **11 szavazattal**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Kártyahúzás — szín',
      difficulty: 3,
      scenario: 'Egy magyar kártyacsomag 32 lapból áll, 4 szín, mindegyikből 8 lap. Egy lapot kihúzunk.',
      question: 'Mennyi a valószínűsége, hogy **piros** színű?',
      options: ['$\\tfrac{1}{8}$', '$\\tfrac{1}{4}$', '$\\tfrac{1}{2}$', '$\\tfrac{1}{32}$'],
      answer: '$\\tfrac{1}{4}$',
      keywords: ['valószínűség', 'kártya'],
      solution: `8 piros lap a 32 közül:

$$P = \\dfrac{8}{32} = \\dfrac{1}{4}$$

**A helyes válasz: $\\tfrac{1}{4}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Számozott kártyák — páratlan összeg',
      difficulty: 7,
      scenario: 'Egy dobozban **1-től 10-ig** számozott kártyák vannak (minden szám egyszer). Vaktában, **visszatevés nélkül** kihúzunk belőle **két** kártyát.',
      question: 'Mi a valószínűsége, hogy a két kihúzott szám **összege páratlan** lesz?',
      visual: null,
      options: ['5/18', '4/9', '1/2', '5/9'],
      answer: '5/9',
      keywords: ['valószínűség', 'visszatevés nélküli húzás', 'paritás'],
      solution: `Az 1–10 számok között **5 páros** és **5 páratlan** szám van. Két szám összege pontosan akkor **páratlan**, ha az egyik **páros**, a másik **páratlan**.

Számoljuk ki a két lehetséges húzási sorrendet (visszatevés nélkül):
1. **Először páros, aztán páratlan:** $\\frac{5}{10} \\cdot \\frac{5}{9} = \\frac{25}{90}$
2. **Először páratlan, aztán páros:** $\\frac{5}{10} \\cdot \\frac{5}{9} = \\frac{25}{90}$

A két kizáró eset összege:
$$P = \\frac{25}{90} + \\frac{25}{90} = \\frac{50}{90} = \\mathbf{\\frac{5}{9}}$$

*(Összes rendezetlen pár: $\\binom{10}{2} = 45$, vegyes párok száma: $5 \\cdot 5 = 25$, így $\\frac{25}{45} = \\frac{5}{9}$.)*

*Az 1/2 a leggyakoribb csapda: visszatevés nélkül az első kártya kihúzása után a másik paritásból több marad a dobozban (5 a 9-ből), ezért a páratlan összeg esélye meghaladja az 50%-ot!*`
    }
  }
};
