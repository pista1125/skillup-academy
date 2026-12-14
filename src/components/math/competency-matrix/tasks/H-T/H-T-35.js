export default {
  id: 'H-T-35',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Délutáni hőmérséklet',
      difficulty: 2,
      scenario: 'A vonaldiagram egy májusi hét délutáni hőmérsékletét mutatja Celsius-fokban.',
      question: 'Melyik napon volt a **leghűvösebb**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: '°C',
        yMin: 0,
        yMax: 30,
        series: [
          {
            name: 'Hőmérséklet',
            color: '#f59e0b',
            points: [
              {
                x: 'Hé',
                y: 18
              },
              {
                x: 'Ke',
                y: 20
              },
              {
                x: 'Sze',
                y: 15
              },
              {
                x: 'Csü',
                y: 22
              },
              {
                x: 'Pé',
                y: 25
              },
              {
                x: 'Szo',
                y: 24
              }
            ]
          }
        ]
      },
      options: ['Hétfőn', 'Kedden', 'Szerdán', 'Csütörtökön'],
      answer: 'Szerdán',
      keywords: ['vonaldiagram', 'leolvasás', 'legkisebb'],
      solution: 'A vonaldiagram legmélyebb pontja **Sze** (szerda) felett van, ahol 15 °C-ot mértek. Tehát **szerdán** volt a leghűvösebb.'
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Energiafogyasztás',
      difficulty: 3,
      scenario: 'Egy család napi áramfogyasztását (kWh) ábrázoltuk.',
      question: 'Melyik napon fogyasztottak a **legkevesebbet**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'kWh',
        yMin: 0,
        yMax: 20,
        series: [
          {
            name: 'Fogyasztás',
            color: '#f59e0b',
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
                y: 9
              },
              {
                x: 'Csü',
                y: 11
              },
              {
                x: 'Pé',
                y: 15
              },
              {
                x: 'Szo',
                y: 18
              },
              {
                x: 'Vas',
                y: 16
              }
            ]
          }
        ]
      },
      options: ['Hétfő', 'Szerda', 'Csütörtök', 'Szombat'],
      answer: 'Szerda',
      keywords: ['vonaldiagram', 'minimum'],
      solution: 'A legalacsonyabb pont: **9 kWh** szerdán.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Napelem délelőtti termelése',
      difficulty: 1,
      scenario: 'A vonaldiagram egy családi ház napelemének óránkénti energiatermelését (kWh) mutatja egy nyári délelőttön.',
      question: 'Melyik egyórás időszakban nőtt a legnagyobb mértékben a termelés?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Termelés',
            color: '#f59e0b',
            points: [
              {
                x: '7:00',
                y: 1
              },
              {
                x: '8:00',
                y: 3
              },
              {
                x: '9:00',
                y: 6
              },
              {
                x: '10:00',
                y: 8
              },
              {
                x: '11:00',
                y: 9
              },
              {
                x: '12:00',
                y: 10
              }
            ]
          }
        ],
        xLabel: 'Időpont',
        yLabel: 'Termelés (kWh)',
        yMin: 0,
        yMax: 10
      },
      options: ['7:00–8:00', '8:00–9:00', '9:00–10:00', '11:00–12:00'],
      answer: '8:00–9:00',
      keywords: ['vonaldiagram', 'meredekség', 'adatleolvasás'],
      solution: `Számoljuk ki az óránkénti növekedéseket (a grafikon meredekségét):
- 7:00–8:00: $3 - 1 = 2$ kWh,
- **8:00–9:00:** $6 - 3 = \\mathbf{3}$ kWh,
- 9:00–10:00: $8 - 6 = 2$ kWh,
- 11:00–12:00: $10 - 9 = 1$ kWh.

A szakasz 8:00 és 9:00 között a legmeredekebb.

*A 11:00–12:00 időszakban a legmagasabb a termelés értéke, de a növekedés ott a legkisebb.*`
    }
  }
};
