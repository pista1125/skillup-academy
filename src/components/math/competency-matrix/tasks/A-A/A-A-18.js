export default {
  id: 'A-A-18',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Derékszögek a ház rajzán',
      difficulty: 4,
      scenario: 'Zsófi egy ház körvonalát rajzolta meg: egy téglalap alakú fal fölé háromszög alakú tetőt tett (a fal és a tető közti vonalat már kiradírozta).',
      question: 'Hány **derékszög** van a ház körvonalában (az ötszög csúcsainál)?',
      visual: {
        type: 'figure',
        width: 8,
        height: 7,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [7, 4],
              [4, 6.5],
              [1, 4]
            ],
            fill: '#fee2e2',
            stroke: '#991b1b'
          }
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '2',
      keywords: ['derékszög', 'sokszög', 'szög'],
      solution: `Nézzük végig az öt csúcsot!

- a két alsó sarok: **derékszög** (a fal függőleges, a talaj vízszintes),
- a fal tetején lévő két sarok: itt a fal és a ferde tető találkozik — ez **nagyobb** a derékszögnél (tompaszög),
- a tető csúcsa: ez is **tompaszög**, mert a tető lapos.

Derékszög tehát **2** van.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Szabályos ötszög szöge',
      difficulty: 4,
      scenario: 'Egy szabályos ötszög belső szögeit vizsgáljuk.',
      question: 'Mekkora egy **belső szöge**?',
      visual: {
        type: 'formula',
        text: 'szabályos ötszög'
      },
      options: ['72°', '90°', '108°', '144°'],
      answer: '108°',
      keywords: ['szög', 'szabályos sokszög'],
      solution: `$(n-2)\\cdot 180° = 3 \\cdot 180° = 540°$.

Egy szög: $\\dfrac{540°}{5} = \\mathbf{108°}$.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Hányszög a kerti pavilon?',
      difficulty: 5,
      scenario: 'Egy kerti pavilon alaprajza konvex sokszög. A tervező kiszámolta, hogy a sokszög belső szögeinek összege **1440°**.',
      question: 'Hány oldalú a sokszög?',
      options: ['8', '9', '10', '12'],
      answer: '10',
      keywords: ['sokszög', 'belső szögek összege'],
      solution: `Egy $n$ oldalú konvex sokszög belső szögeinek összege $(n - 2) \\cdot 180°$.

$(n - 2) \\cdot 180 = 1440 \\Rightarrow n - 2 = 8 \\Rightarrow n = \\mathbf{10}$.`
    }
  }
};
