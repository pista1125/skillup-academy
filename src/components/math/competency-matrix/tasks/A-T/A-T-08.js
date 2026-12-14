export default {
  id: 'A-T-08',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Kis zászló kerülete',
      difficulty: 2,
      scenario: 'Egy háromszög alakú kis zászló mindhárom oldala **7 cm** hosszú.',
      question: 'Hány centiméter a zászló **kerülete**?',
      visual: {
        type: 'triangle',
        base: 7,
        side: 7,
        unit: 'cm'
      },
      options: ['14 cm', '21 cm', '28 cm', '49 cm'],
      answer: '21 cm',
      keywords: ['kerület', 'háromszög'],
      solution: `A háromszög kerülete a három oldal hosszának összege:

7 + 7 + 7 = 3 · 7 = **21 cm**.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.1',
      title: 'Szabályos háromszög kerülete',
      difficulty: 2,
      scenario: 'Egy **szabályos háromszög** alakú jelzőtábla minden oldala **12 cm** hosszú.',
      question: 'Mekkora a tábla **kerülete**?',
      visual: {
        type: 'triangle',
        type2: 'equilateral',
        base: 12,
        side: 12,
        unit: 'cm'
      },
      options: ['24 cm', '30 cm', '36 cm', '48 cm'],
      answer: '36 cm',
      keywords: ['kerület', 'szabályos háromszög'],
      solution: `**Lépések:**

1. Szabályos háromszögnél minden oldal egyenlő.
2. $K = 3 \\cdot 12 = \\mathbf{36}$ cm.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Egyenlő szárú háromszög szögei',
      difficulty: 2,
      scenario: 'Egy egyenlő szárú háromszög szárszöge (a két egyenlő szár közötti szög) **40°**.',
      question: 'Mekkora a háromszög egyik alapon fekvő szöge?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.5, 0.8],
              [5.5, 0.8],
              [3.5, 5.2]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [3.5, 4.3],
            text: '40°',
            color: '#b91c1c'
          },
          {
            kind: 'text',
            at: [2.25, 1.25],
            text: '?',
            color: '#1e40af'
          },
          {
            kind: 'text',
            at: [4.75, 1.25],
            text: '?',
            color: '#1e40af'
          }
        ]
      },
      options: ['40°', '70°', '100°', '140°'],
      answer: '70°',
      keywords: ['egyenlő szárú háromszög', 'belső szögek összege'],
      solution: `A háromszög belső szögeinek összege $180^\\circ$, az egyenlő szárú háromszög két alapon fekvő szöge pedig egyenlő.

A két alapon fekvő szög összege: $180^\\circ - 40^\\circ = 140^\\circ$.

Egy alapon fekvő szög: $140^\\circ : 2 = \\mathbf{70^\\circ}$.`
    }
  }
};
