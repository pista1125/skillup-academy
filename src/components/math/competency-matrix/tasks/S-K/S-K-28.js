export default {
  id: 'S-K-28',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '3.1',
      title: 'Könyvkölcsönzés két hónapban',
      difficulty: 5,
      scenario: 'Az iskolai könyvtárban feljegyezték, hány könyvet kölcsönöztek ki a gyerekek októberben és novemberben négy témakörből.',
      question: 'Összesen hány könyvvel **többet** kölcsönöztek novemberben, mint októberben?',
      visual: {
        type: 'groupedBar',
        categories: ['Mese', 'Kaland', 'Állatok', 'Képregény'],
        series: [
          {
            name: 'Október',
            color: '#3b82f6',
            values: [18, 24, 15, 21]
          },
          {
            name: 'November',
            color: '#f59e0b',
            values: [22, 19, 25, 24]
          }
        ],
        yMax: 40,
        yLabel: 'Kölcsönzések (db)'
      },
      options: ['10 könyvvel', '12 könyvvel', '15 könyvvel', '17 könyvvel'],
      answer: '12 könyvvel',
      keywords: ['csoportosított oszlopdiagram', 'összehasonlítás', 'adatgyűjtés'],
      solution: `Adjuk össze külön a két hónap kölcsönzéseit:
- Október: 18 + 24 + 15 + 21 = **78 könyv**
- November: 22 + 19 + 25 + 24 = **90 könyv**

A különbség: 90 − 78 = **12 könyvvel** több.

*Vigyázz: a Kaland könyveknél novemberben kevesebbet kölcsönöztek (19 < 24), ezért a növekedéseket nem szabad egyszerűen összeadni a csökkenés levonása nélkül!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '3.1',
      title: 'Internet-használat kor szerint',
      difficulty: 6,
      scenario: 'Egy felmérés szerint 120 fő napi internet-használatát mértek három korcsoportban. A csoportosított oszlopdiagram mutatja, hányan tartoznak az **1 óránál kevesebb**, **1–3 óra** és **3 óránál több** kategóriába korcsoportonként.',
      question: 'A **14–18 éves** korcsoport hány százaléka internetezik **naponta 3 óránál többet**?',
      visual: {
        type: 'groupedBar',
        categories: ['10–13 év', '14–18 év', '19+ év'],
        yMax: 30,
        yLabel: 'Fő',
        series: [
          {
            name: '<1 óra',
            color: '#22c55e',
            values: [20, 5, 10]
          },
          {
            name: '1–3 óra',
            color: '#f59e0b',
            values: [15, 15, 20]
          },
          {
            name: '>3 óra',
            color: '#ef4444',
            values: [5, 20, 10]
          }
        ]
      },
      options: ['25%', '40%', '50%', '60%'],
      answer: '50%',
      keywords: ['csoportosított oszlopdiagram', 'arány', 'százalék'],
      solution: `A **14–18 éves** csoport teljes létszáma: $5 + 15 + 20 = 40$ fő.

**>3 órát használók:** $20$ fő.

$$\\dfrac{20}{40} = \\dfrac{1}{2} = \\mathbf{50\\%}$$

**A helyes válasz: 50%.**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '3.5',
      title: 'Csonkolt tengelyű reklámdiagram',
      difficulty: 5,
      scenario: 'Négy mobilszolgáltató ügyfél-elégedettségét (százalékban) az alábbi oszlopdiagram mutatja. A **Gamma** reklámjában ez áll: *„A diagramon az oszlopunk négyszer olyan magas, mint a Deltáé, tehát négyszer olyan elégedettek az ügyfeleink!”*',
      question: 'Melyik értékelés **helyes** matematikai szempontból?',
      visual: {
        type: 'barChart',
        yMin: 80,
        yMax: 100,
        yLabel: 'Elégedettség (%)',
        xLabel: 'Szolgáltató',
        bars: [
          {
            label: 'Alfa',
            value: 92,
            color: '#64748b'
          },
          {
            label: 'Béta',
            value: 88,
            color: '#64748b'
          },
          {
            label: 'Gamma',
            value: 96,
            color: '#2563eb'
          },
          {
            label: 'Delta',
            value: 84,
            color: '#ef4444'
          }
        ]
      },
      options: [
        'A reklám hamis: a csonkolt tengely miatt látszik 4-szeresnek, a valóságban csak 12 százalékpont (kb. 14%) a különbség.',
        'A reklám igaz, mert 96 − 80 = 16, ami pontosan négyszerese a 84 − 80 = 4 értéknek.',
        'A reklám hamis, mert a Gamma elégedettsége valójában csak kétszerese a Deltáénak.',
        'A reklám hamis, mert az oszlopdiagramon nem szabad százalékos értékeket ábrázolni.'
      ],
      answer: 'A reklám hamis: a csonkolt tengely miatt látszik 4-szeresnek, a valóságban csak 12 százalékpont (kb. 14%) a különbség.',
      keywords: ['félrevezető diagram', 'csonkolt tengely', 'adatábrázolás', 'értékelés'],
      solution: `A függőleges tengely nem $0$-tól, hanem **$80$-tól** indul (csonkolt tengely).

- **Vizuális magasságok:** Gamma $96 - 80 = 16$ egység, Delta $84 - 80 = 4$ egység — a rajzon valóban $4$-szeres a különbség.
- **Valódi értékek:** $96\\%$ és $84\\%$. A különbség mindössze $96 - 84 = 12$ százalékpont, az arány pedig:
$$\\frac{96}{84} = \\frac{8}{7} \\approx 1{,}143 \\quad (\\text{kb. } 14{,}3\\%\\text{-kal nagyobb}).$$

*A csonkolt tengely felnagyítja a kis különbségeket, ezért az oszlopok magasságának aránya ilyenkor nem egyezik a valódi adatok arányával.*`
    }
  }
};
