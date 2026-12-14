export default {
  id: 'H-T-13',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Matricalapok ára',
      difficulty: 2,
      scenario: 'A papírboltban **2 csomag** matrica **360 Ft**-ba kerül.',
      question: 'Mennyibe kerül **4 csomag** matrica?',
      visual: {
        type: 'table',
        headers: ['Csomagok száma', 'Ár (Ft)'],
        rows: [
          ['2 csomag', '360 Ft'],
          ['4 csomag', '?']
        ]
      },
      options: ['540 Ft', '620 Ft', '720 Ft', '800 Ft'],
      answer: '720 Ft',
      keywords: ['arányosság', 'duplázás', 'ár'],
      solution: `A 4 csomag pontosan kétszer annyi, mint a 2 csomag, ezért az ára is a kétszerese:

360 · 2 = **720 Ft**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Hőmérséklet — hét',
      difficulty: 2,
      scenario: 'A diagram egy hét napjainak átlaghőmérsékletét mutatja.',
      question: 'Melyik napon volt a **legmelegebb**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: '°C',
        yMin: 0,
        yMax: 20,
        series: [
          {
            name: 'Hőm.',
            color: '#ef4444',
            points: [
              {
                x: 'Hé',
                y: 10
              },
              {
                x: 'Ke',
                y: 12
              },
              {
                x: 'Sze',
                y: 14
              },
              {
                x: 'Csü',
                y: 15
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
      options: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök'],
      answer: 'Csütörtök',
      keywords: ['vonaldiagram', 'adatleolvasás'],
      solution: 'A legmagasabb oszlop: **15°C** a(z) **csütörtök** napon.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Téli hőmérséklet-változás',
      difficulty: 2,
      scenario: 'A vonaldiagram egy januári napon mért hőmérsékletet mutatja 6:00-tól 21:00-ig.',
      question: 'Hány °C-kal volt melegebb **15:00-kor**, mint **6:00-kor**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Időpont',
        yLabel: 'Hőmérséklet (°C)',
        yMin: -6,
        yMax: 4,
        series: [
          {
            name: 'Hőmérséklet',
            color: '#2563eb',
            points: [
              {
                x: '6:00',
                y: -6
              },
              {
                x: '9:00',
                y: -3
              },
              {
                x: '12:00',
                y: 2
              },
              {
                x: '15:00',
                y: 4
              },
              {
                x: '18:00',
                y: 0
              },
              {
                x: '21:00',
                y: -4
              }
            ]
          }
        ]
      },
      options: ['2 °C', '6 °C', '10 °C', '12 °C'],
      answer: '10 °C',
      keywords: ['vonaldiagram', 'negatív számok', 'különbség'],
      solution: `A grafikonról leolvasható értékek:
- 6:00-kor: $-6\\text{ °C}$,
- 15:00-kor: $+4\\text{ °C}$.

A hőmérséklet-különbség:
$$4 - (-6) = 4 + 6 = \\mathbf{10\\text{ °C}}$$

*A 2 °C akkor adódna, ha a két szám abszolút értékét kivonnánk egymásból ($6 - 4 = 2$).*`
    }
  }
};
