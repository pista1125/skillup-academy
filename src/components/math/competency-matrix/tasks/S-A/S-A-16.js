export default {
  id: 'S-A-16',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Tavaszi hőmérséklet',
      difficulty: 3,
      scenario: 'Egy áprilisi héten minden délben feljegyezték a hőmérsékletet az iskola udvarán.',
      question: 'Hány fok a különbség a **legmelegebb** és a **leghidegebb** déli mérés között?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Hétfő',
            value: 14,
            color: '#3b82f6'
          },
          {
            label: 'Kedd',
            value: 19,
            color: '#f59e0b'
          },
          {
            label: 'Szerda',
            value: 12,
            color: '#3b82f6'
          },
          {
            label: 'Csütörtök',
            value: 21,
            color: '#ef4444'
          },
          {
            label: 'Péntek',
            value: 17,
            color: '#f59e0b'
          }
        ],
        yLabel: '°C',
        yMax: 25
      },
      options: ['7 °C', '8 °C', '9 °C', '11 °C'],
      answer: '9 °C',
      keywords: ['terjedelem', 'oszlopdiagram', 'különbség'],
      solution: `Olvassuk le a legmagasabb és a legalacsonyabb oszlopot:

- legmelegebb (csütörtök): **21 °C**
- leghidegebb (szerda): **12 °C**

A különbség: 21 − 12 = **9 °C**.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Úszóverseny — időeredmények terjedelme',
      difficulty: 4,
      scenario: 'Hat versenyző 100 m-es úszási időeredményei másodpercben: $62, 58, 65, 60, 71, 59$.',
      question: 'Mekkora az **időeredmények terjedelme**?',
      options: ['9 s', '11 s', '13 s', '15 s'],
      answer: '13 s',
      keywords: ['terjedelem', 'max', 'min'],
      solution: `**Legnagyobb érték:** $71$ s.

**Legkisebb érték:** $58$ s.

**Terjedelem:** $71 - 58 = \\mathbf{13}$ s.

**A helyes válasz: 13 s.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Két osztály versenyeredményei',
      difficulty: 5,
      scenario: 'A 8.A és a 8.B osztály négy tantárgyi vetélkedőn vett részt. A két osztály elért pontszámait a csoportosított oszlopdiagram mutatja.',
      question: 'Melyik osztály **átlagpontszáma** lett magasabb a négy vetélkedőn, és **mennyivel**?',
      visual: {
        type: 'groupedBar',
        categories: ['Matematika', 'Történelem', 'Biológia', 'Angol'],
        series: [
          {
            name: '8.A',
            color: '#2563eb',
            values: [84, 72, 68, 88]
          },
          {
            name: '8.B',
            color: '#f59e0b',
            values: [76, 86, 78, 84]
          }
        ],
        yMax: 100,
        yLabel: 'Pontszám'
      },
      options: ['A 8.B, 3 ponttal', 'A 8.B, 12 ponttal', 'A 8.A, 3 ponttal', 'Egyenlő lett az átlaguk'],
      answer: 'A 8.B, 3 ponttal',
      keywords: ['csoportosított oszlopdiagram', 'átlag', 'összehasonlítás'],
      solution: `Számoljuk ki mindkét osztály összpontszámát és átlagát:

- **8.A:** $84 + 72 + 68 + 88 = 312$ pont → átlag: $312 : 4 = 78$ pont.
- **8.B:** $76 + 86 + 78 + 84 = 324$ pont → átlag: $324 : 4 = 81$ pont.

A 8.B átlaga magasabb, mégpedig $81 - 78 = \\mathbf{3}$ ponttal.

*A 12 pont az összpontszámok különbsége ($324 - 312$), nem az átlagoké.*`
    }
  }
};
