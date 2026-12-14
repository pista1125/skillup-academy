export default {
  id: 'S-T-05',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Délelőtti hőmérséklet',
      difficulty: 2,
      scenario: 'Az osztálykiránduláson óránként megmérték a levegő hőmérsékletét 8 órától délig. Az adatokat a vonaldiagram mutatja.',
      question: 'Hány fokkal volt melegebb **12 órakor**, mint **8 órakor**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Időpont',
        yLabel: 'Hőmérséklet (°C)',
        yMin: 10,
        yMax: 24,
        series: [
          {
            name: 'Hőmérséklet',
            color: '#ef4444',
            points: [
              {
                x: '8 óra',
                y: 12
              },
              {
                x: '9 óra',
                y: 14
              },
              {
                x: '10 óra',
                y: 17
              },
              {
                x: '11 óra',
                y: 19
              },
              {
                x: '12 óra',
                y: 21
              }
            ]
          }
        ]
      },
      options: ['7 °C-kal', '8 °C-kal', '9 °C-kal', '10 °C-kal'],
      answer: '9 °C-kal',
      keywords: ['vonaldiagram', 'hőmérséklet', 'különbség'],
      solution: `Leolvassuk a két időponthoz tartozó hőmérsékletet:
- 8 órakor: **12 °C**
- 12 órakor: **21 °C**

A különbség: 21 − 12 = **9 °C-kal** volt melegebb.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Osztálykirándulás — vonaldiagram',
      difficulty: 2,
      scenario: 'Egy ötnapos osztálykirándulás során minden nap feljegyezték a délutáni hőmérsékletet.',
      question: 'Melyik napon volt a **legmelegebb** délután?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'Hőmérséklet (°C)',
        yMin: 10,
        yMax: 30,
        points: [
          {
            x: 'Hétfő',
            y: 18
          },
          {
            x: 'Kedd',
            y: 22
          },
          {
            x: 'Szerda',
            y: 25
          },
          {
            x: 'Csütörtök',
            y: 27
          },
          {
            x: 'Péntek',
            y: 24
          }
        ]
      },
      options: ['Hétfő', 'Szerda', 'Csütörtök', 'Péntek'],
      answer: 'Csütörtök',
      keywords: ['vonaldiagram', 'adatleolvasás', 'maximum'],
      solution: `**Leolvasás a vonaldiagramról:**

A pontok közül a legmagasabb **27 °C**, ami a **csütörtökhöz** tartozik.

**A helyes válasz: Csütörtök.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.6',
      title: 'Téli hőmérséklet — terjedelem',
      difficulty: 3,
      scenario: 'Egy hegyi meteorológiai állomáson egy téli napon 4 óránként mérték a levegő hőmérsékletét (°C). Az adatokat a vonaldiagram mutatja.',
      question: 'Mennyi a mért napi hőmérsékletek terjedelme?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Hőmérséklet',
            color: '#2563eb',
            points: [
              {
                x: '0 óra',
                y: -5
              },
              {
                x: '4 óra',
                y: -10
              },
              {
                x: '8 óra',
                y: -5
              },
              {
                x: '12 óra',
                y: 5
              },
              {
                x: '16 óra',
                y: 10
              },
              {
                x: '20 óra',
                y: 0
              }
            ]
          }
        ],
        xLabel: 'Időpont',
        yLabel: 'Hőmérséklet (°C)',
        yMin: -15,
        yMax: 15
      },
      options: ['0 °C', '10 °C', '15 °C', '20 °C'],
      answer: '20 °C',
      keywords: ['vonaldiagram', 'terjedelem', 'negatív számok'],
      solution: `A terjedelem a legnagyobb és a legkisebb adat különbsége.

A diagramról: $\\max = 10\\text{ °C}$ (16 órakor), $\\min = -10\\text{ °C}$ (4 órakor).

$$R = 10 - (-10) = 10 + 10 = \\mathbf{20}\\text{ °C}.$$

*A 0 °C akkor adódna, ha a két értéket összeadnánk kivonás helyett.*`
    }
  }
};
