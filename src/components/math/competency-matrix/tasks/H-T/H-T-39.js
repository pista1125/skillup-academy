export default {
  id: 'H-T-39',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '1.4',
      title: 'Ákos szabálya',
      difficulty: 3,
      scenario: 'Ákos minden bemenő számból ugyanazzal a szabállyal számolja ki a kimenő számot.',
      question: 'Melyik szám hiányzik a táblázatból?',
      visual: {
        type: 'table',
        caption: 'Ákos táblázata',
        headers: ['Bemenet', '2', '4', '6', '9'],
        rows: [
          ['Kimenet', '6', '12', '18', '?']
        ]
      },
      options: ['21', '24', '27', '30'],
      answer: '27',
      keywords: ['hozzárendelés', 'szabály', 'szorzás'],
      solution: `Minden kimenő szám a bemenő szám **háromszorosa**: 2 · 3 = 6, 4 · 3 = 12, 6 · 3 = 18.

Ezért a 9-hez tartozó szám: 9 · 3 = **27**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Időjárás — csapadék',
      difficulty: 2,
      scenario: 'Budapest öt napjának csapadékmennyisége (mm) piktogramon (1 csepp = 2 mm).',
      question: 'Hány mm csapadék hullott **csütörtökön**?',
      visual: {
        type: 'pictogram',
        unit: 2,
        unitLabel: 'mm',
        rows: [
          {
            label: 'Hétfő',
            count: 3
          },
          {
            label: 'Kedd',
            count: 1
          },
          {
            label: 'Szerda',
            count: 0
          },
          {
            label: 'Csütörtök',
            count: 5
          },
          {
            label: 'Péntek',
            count: 2
          }
        ]
      },
      options: ['6 mm', '8 mm', '10 mm', '12 mm'],
      answer: '10 mm',
      keywords: ['piktogram', 'csapadék'],
      solution: '5 csepp × 2 mm = **10 mm**.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Hőmérséklet a hegycsúcson',
      difficulty: 2,
      scenario: 'A vonaldiagram egy téli napon a levegő hőmérsékletét (°C) mutatja a tengerszint feletti magasság függvényében.',
      question: 'Hány fokkal csökken a hőmérséklet **500 m** emelkedésenként a diagram szerint?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Hőmérséklet',
            color: '#0891b2',
            points: [
              {
                x: '0 m',
                y: 4
              },
              {
                x: '500 m',
                y: 1
              },
              {
                x: '1000 m',
                y: -2
              },
              {
                x: '1500 m',
                y: -5
              },
              {
                x: '2000 m',
                y: -8
              }
            ]
          }
        ],
        xLabel: 'Magasság',
        yLabel: 'Hőmérséklet (°C)',
        yMin: -8,
        yMax: 4
      },
      options: ['2 °C-kal', '3 °C-kal', '4 °C-kal', '6 °C-kal'],
      answer: '3 °C-kal',
      keywords: ['grafikon leolvasása', 'lineáris összefüggés', 'negatív számok'],
      solution: `Olvassuk le két szomszédos pont értékét (pl. 0 m-en $4\\,^\\circ\\text{C}$, 500 m-en $1\\,^\\circ\\text{C}$, 1000 m-en $-2\\,^\\circ\\text{C}$):
$$4 - 1 = 3, \\qquad 1 - (-2) = 3.$$

Tehát 500 m emelkedésenként **3 °C-kal** csökken a hőmérséklet.

*A 6 °C az 1000 m-re jutó csökkenés.*`
    }
  }
};
