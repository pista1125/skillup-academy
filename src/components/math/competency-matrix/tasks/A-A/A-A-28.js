export default {
  id: 'A-A-28',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Képkeret',
      difficulty: 4,
      scenario: 'Egy fényképkeretet négyzethálóra rajzoltunk. A színes rész a keret, a fehér rész a kép helye.',
      question: 'Hány kis négyzetből áll **csak a keret**?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [6, 0],
              [6, 5],
              [0, 5]
            ],
            fill: '#c4b5fd',
            stroke: '#5b21b6'
          },
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [5, 1],
              [5, 4],
              [1, 4]
            ],
            fill: '#ffffff',
            stroke: '#5b21b6'
          }
        ]
      },
      options: ['12', '14', '18', '30'],
      answer: '18',
      keywords: ['terület', 'kivonás', 'keret'],
      solution: `A teljes keret a képpel együtt: 6 · 5 = **30** négyzet.

A kép helye: 4 · 3 = **12** négyzet.

Csak a keret: 30 − 12 = **18** négyzet.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Képkeret — területe',
      difficulty: 4,
      scenario: 'Egy fénykép **30 cm × 20 cm**, köré **5 cm széles** egyenletes képkeretet tesznek.',
      question: 'Mekkora **csak a keret** (a fa rész) területe?',
      visual: {
        type: 'rectangle',
        widthM: 40,
        heightM: 30,
        label: 'keret',
        fill: '#a07850',
        unit: 'cm'
      },
      options: ['500 cm²', '600 cm²', '900 cm²', '1200 cm²'],
      answer: '600 cm²',
      keywords: ['terület', 'kivonás', 'keret'],
      solution: `**Külső méret:** minden oldalhoz kétszer hozzáadódik 5 cm.

- Szélesség: $30 + 2 \\cdot 5 = 40$ cm
- Magasság: $20 + 2 \\cdot 5 = 30$ cm
- Külső terület: $40 \\cdot 30 = 1200$ cm²

**Belső (a kép):** $30 \\cdot 20 = 600$ cm².

**Keret területe:** $1200 - 600 = \\mathbf{600}$ cm².`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Fakeret területe',
      difficulty: 4,
      scenario: 'Egy képkeret külső méretei **40 cm × 30 cm**, a fa rész mindenhol **5 cm** széles.',
      question: 'Mekkora a fa rész (csak a keret) területe?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [8, 0],
              [8, 6],
              [0, 6]
            ],
            fill: '#d6b48c',
            stroke: '#78350f'
          },
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [7, 5],
              [1, 5]
            ],
            fill: '#ffffff',
            stroke: '#78350f'
          },
          {
            kind: 'text',
            at: [4, 6.4],
            text: '40 cm'
          },
          {
            kind: 'text',
            at: [8.15, 3],
            text: '30 cm',
            anchor: 'start'
          },
          {
            kind: 'text',
            at: [4, 0.5],
            text: '5 cm',
            size: 11
          }
        ]
      },
      options: ['500 cm²', '600 cm²', '700 cm²', '1200 cm²'],
      answer: '600 cm²',
      keywords: ['terület', 'kivonás', 'keret'],
      solution: `**Belső (kép) méretei:** $40 - 2 \\cdot 5 = 30$ cm és $30 - 2 \\cdot 5 = 20$ cm.

**Keret:** $40 \\cdot 30 - 30 \\cdot 20 = 1200 - 600 = \\mathbf{600}$ cm².

*A 700 cm² úgy jön ki, ha a kerületet (140 cm) szorozzuk 5-tel — ekkor a sarkokat kétszer számoljuk.*`
    }
  }
};
