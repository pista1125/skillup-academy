export default {
  id: 'S-A-40',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '2.4',
      title: 'Nyári tábor turnusai',
      difficulty: 4,
      scenario: 'A csoportosított oszlopdiagram azt mutatja, hány lány és hány fiú vett részt egy nyári tábor három turnusában.',
      question: 'Összesen hány **lánnyal** több táborozott a három turnusban együtt, mint fiúval?',
      visual: {
        type: 'groupedBar',
        categories: ['1. turnus', '2. turnus', '3. turnus'],
        series: [
          {
            name: 'Lányok',
            values: [18, 22, 16],
            color: '#ec4899'
          },
          {
            name: 'Fiúk',
            values: [14, 20, 19],
            color: '#2563eb'
          }
        ],
        yMax: 25,
        yLabel: 'Tanulók (fő)'
      },
      options: ['2 fővel több', '3 fővel több', '4 fővel több', '6 fővel több'],
      answer: '3 fővel több',
      keywords: ['csoportosított oszlopdiagram', 'összegzés', 'különbség'],
      solution: `1. Lányok száma összesen:
18 + 22 + 16 = 56 fő.

2. Fiúk száma összesen:
14 + 20 + 19 = 53 fő.

3. Különbség: 56 − 53 = **3 fővel több** lány táborozott.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Kórházi ágyfoglaltság',
      difficulty: 5,
      scenario: 'Egy kórházi részlegen 10 napon át feljegyezték a foglalt ágyak számát: $8, 10, 9, 10, 11, 10, 9, 12, 10, 11$.',
      question: 'Mennyi a **módusz**?',
      options: ['9', '10', '11', '12'],
      answer: '10',
      keywords: ['módusz'],
      solution: `Gyakoriságok: 8 → 1, 9 → 2, **10 → 4**, 11 → 2, 12 → 1.

A leggyakoribb a **10**.

**A helyes válasz: 10.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Könyvtári kölcsönzések — szombati ugrás',
      difficulty: 6,
      scenario: 'Egy városi könyvtárban hétfőtől péntekig (5 munkanapon) naponta átlagosan 64 könyvet kölcsönöztek ki. A szombati olvasónap után a hétfőtől szombatig tartó 6 napos időszak napi átlaga 70 könyvre emelkedett.',
      question: 'Hány könyvet kölcsönöztek ki szombaton?',
      visual: {
        type: 'table',
        caption: 'Könyvtári kölcsönzési adatok',
        headers: ['Időszak', 'Napok száma', 'Napi átlag'],
        rows: [
          ['Hétfő–péntek', '5 nap', '64 könyv'],
          ['Hétfő–szombat', '6 nap', '70 könyv']
        ]
      },
      options: ['76 könyv', '80 könyv', '94 könyv', '100 könyv'],
      answer: '100 könyv',
      keywords: ['átlag', 'összeg visszaszámítása', 'statisztika'],
      solution: `Számítsuk ki a kikölcsönzött könyvek összmennyiségét a két időszakban:

- Hétfőtől péntekig (5 nap): $5 \\cdot 64 = 320$ könyv.
- Hétfőtől szombatig (6 nap): $6 \\cdot 70 = 420$ könyv.

A kettő különbsége a szombati kölcsönzés:

$$420 - 320 = \\mathbf{100} \\text{ könyv}$$

*A 76 könyv tipikus hiba: csak a 6-os átlagnövekedést adja hozzá a 70-hez ($70 + 6$), mintha csak egy nap átlagát kellett volna megemelni.*`
    }
  }
};
