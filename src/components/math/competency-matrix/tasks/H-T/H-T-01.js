export default {
  id: 'H-T-01',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Őszi hőmérséklet',
      difficulty: 2,
      scenario: 'Egy szeptemberi héten minden délben megmérték a hőmérsékletet az iskola udvarán. A vonaldiagram ezt mutatja.',
      question: 'Hány fok volt **szerdán** délben?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: '°C',
        yMin: 0,
        yMax: 25,
        series: [
          {
            name: 'Hőmérséklet',
            color: '#0891b2',
            points: [
              {
                x: 'Hétfő',
                y: 18
              },
              {
                x: 'Kedd',
                y: 20
              },
              {
                x: 'Szerda',
                y: 15
              },
              {
                x: 'Csüt.',
                y: 14
              },
              {
                x: 'Péntek',
                y: 19
              }
            ]
          }
        ]
      },
      options: ['14 °C', '15 °C', '18 °C', '20 °C'],
      answer: '15 °C',
      keywords: ['vonaldiagram', 'leolvasás', 'hőmérséklet'],
      solution: `Keressük meg az alsó tengelyen a **Szerda** feliratot, majd menjünk felfelé a pontig!

A pont pontosan a **15 °C** vonalán áll.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Hőmérsékleti görbe',
      difficulty: 3,
      scenario: 'Az alábbi vonaldiagram egy októberi hét napjainak hőmérsékletét mutatja.',
      question: 'Melyik nap volt a legmelegebb?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: '°C',
        yMin: 0,
        yMax: 20,
        series: [
          {
            name: 'Hőmérséklet (°C)',
            color: '#ef4444',
            points: [
              {
                x: 'Hé',
                y: 12
              },
              {
                x: 'Ke',
                y: 14
              },
              {
                x: 'Sze',
                y: 17
              },
              {
                x: 'Csü',
                y: 18
              },
              {
                x: 'Pé',
                y: 13
              },
              {
                x: 'Szo',
                y: 9
              },
              {
                x: 'Vas',
                y: 8
              }
            ]
          }
        ]
      },
      options: ['Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
      answer: 'Csütörtök',
      keywords: ['diagram', 'adatleolvasás'],
      solution: `**Leolvasás:**

A görbe **csütörtökön** éri el a legnagyobb értékét: **18 °C**. Ennél magasabb oszlop nincs.

**A helyes válasz: Csütörtök.**`
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Siklóernyős magasságprofilja',
      difficulty: 2,
      scenario: 'Egy siklóernyős GPS-rögzítőjéről letöltötték a repülés adatait. A vonaldiagram a megtett vízszintes táv függvényében mutatja a tengerszint feletti magasságot. A mérési pontok között a siklóernyős egyenletesen ereszkedett vagy tartotta a magasságát.',
      question: 'Milyen magasan repült a siklóernyős, amikor a megtett táv **2250 m** volt?',
      visual: {
        type: 'lineChart',
        xLabel: 'Megtett táv (m)',
        yLabel: 'Magasság (m)',
        yMin: 200,
        yMax: 260,
        series: [
          {
            name: 'Magasság',
            color: '#2563eb',
            points: [
              {
                x: '0',
                y: 250
              },
              {
                x: '500',
                y: 240
              },
              {
                x: '1000',
                y: 230
              },
              {
                x: '1500',
                y: 230
              },
              {
                x: '2000',
                y: 220
              },
              {
                x: '2500',
                y: 210
              }
            ]
          }
        ]
      },
      options: ['210 m', '215 m', '220 m', '225 m'],
      answer: '215 m',
      keywords: ['vonaldiagram', 'adatleolvasás', 'lineáris interpoláció'],
      solution: `A **2250 m** pontosan félúton van a 2000 m és a 2500 m között.

A grafikonról leolvasható:
- $2000\\text{ m}$-nél a magasság $220\\text{ m}$,
- $2500\\text{ m}$-nél a magasság $210\\text{ m}$.

Egyenletes ereszkedésnél a felezőpont magassága a két érték átlaga:
$$\\frac{220 + 210}{2} = \\mathbf{215\\text{ m}}$$

*A 220 m a 2000 m-hez, a 210 m pedig a 2500 m-hez tartozó leolvasás.*`
    }
  }
};
