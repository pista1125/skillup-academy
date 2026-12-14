export default {
  id: 'S-T-12',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.2',
      thinkingSub: '1.6',
      title: 'Kedvenc sportok — piktogram',
      difficulty: 2,
      scenario: 'Az iskolai sportnapon felmérték a gyerekek kedvenc sportját. A piktogramban **1 jel = 5 gyereket** jelent.',
      question: 'Hány gyerek választotta az **úszást**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Foci',
            count: '⚽⚽⚽⚽',
            unit: '4 jel',
            color: '#dcfce7'
          },
          {
            label: 'Úszás',
            count: '🏊🏊🏊',
            unit: '3 jel',
            color: '#dbeafe'
          },
          {
            label: 'Kosárlabda',
            count: '🏀🏀',
            unit: '2 jel',
            color: '#ffedd5'
          }
        ]
      },
      options: ['3 gyerek', '10 gyerek', '15 gyerek', '20 gyerek'],
      answer: '15 gyerek',
      keywords: ['piktogram', 'adatábrázolás', 'szorzás'],
      solution: `Az úszásnál **3 jel** látható, és minden jel 5 gyereket jelent:
3 · 5 = **15 gyerek** választotta az úszást.`
    },
    6: {
      contentSub: '4.2',
      thinkingSub: '1.6',
      title: 'Piktogram — kedvenc sportok',
      difficulty: 1,
      scenario: 'A piktogram a 6. évfolyam diákjainak kedvenc sportját mutatja (1 jel = 1 diák).',
      question: 'Hányan választották a **focit**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Foci',
            count: 9,
            unit: 'fő',
            color: '#16a34a'
          },
          {
            label: 'Kosár',
            count: 5,
            unit: 'fő',
            color: '#ea580c'
          },
          {
            label: 'Úszás',
            count: 4,
            unit: 'fő',
            color: '#0ea5e9'
          },
          {
            label: 'Kerékpár',
            count: 3,
            unit: 'fő',
            color: '#a855f7'
          }
        ]
      },
      options: ['5', '7', '9', '12'],
      answer: '9',
      keywords: ['piktogram', 'adatleolvasás'],
      solution: `**Piktogram leolvasása:**

A **Foci** soránál **9 jel** van, minden jel 1 diákot jelent.

**A helyes válasz: 9 diák.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Könyvtári kölcsönzések — csoportosított oszlopdiagram',
      difficulty: 3,
      scenario: 'Egy városi könyvtár a csoportosított oszlopdiagramon rögzítette, hány ezer kötetet kölcsönöztek négy témakörben 2023-ban és 2024-ben.',
      question: 'A két év alatt **összesen** melyik témakörből kölcsönözték a **legkevesebb** kötetet?',
      visual: {
        type: 'groupedBar',
        categories: ['Regény', 'Sci-fi', 'Történelem', 'Képregény'],
        series: [
          {
            name: '2023',
            color: '#2563eb',
            values: [14, 11, 8, 10]
          },
          {
            name: '2024',
            color: '#f59e0b',
            values: [16, 13, 11, 8]
          }
        ],
        yMax: 20,
        yLabel: 'Kölcsönzések (ezer db)'
      },
      options: ['Regény', 'Sci-fi', 'Történelem', 'Képregény'],
      answer: 'Képregény',
      keywords: ['csoportosított oszlopdiagram', 'összehasonlítás', 'adatleolvasás'],
      solution: `Összegezzük a két év adatait témakörönként (ezer db):
- Regény: $14 + 16 = 30$
- Sci-fi: $11 + 13 = 24$
- Történelem: $8 + 11 = 19$
- Képregény: $10 + 8 = \\mathbf{18}$

A két év alatt összesen a **Képregény** témakörből kölcsönözték a legkevesebbet ($18$ ezer kötet).

*Csapda: 2023-ban a Történelem volt a legkisebb (8), de a két év összegében a Képregény kevesebb.*`
    }
  }
};
