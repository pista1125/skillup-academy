export default {
  id: 'A-A-49',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.2',
      thinkingSub: '2.3',
      title: 'Doboz a labdának',
      difficulty: 4,
      scenario: 'Egy labda átmérője (a legszélesebb része) **12 cm**. Kocka alakú dobozt keresünk hozzá, amelybe éppen belefér.',
      question: 'Legalább mekkora legyen a doboz éle?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [5, 1],
              [5, 5],
              [1, 5]
            ],
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'circle',
            c: [3, 3],
            r: 2,
            fill: '#fdba74',
            stroke: '#9a3412'
          },
          {
            kind: 'line',
            from: [1, 3],
            to: [5, 3],
            color: '#9a3412',
            dashed: true
          },
          {
            kind: 'text',
            at: [3, 3.45],
            text: '12 cm'
          }
        ]
      },
      options: ['6 cm', '12 cm', '24 cm', '36 cm'],
      answer: '12 cm',
      keywords: ['befoglaló test', 'kocka', 'átmérő'],
      solution: `A labda minden irányban **12 cm** széles (ez az átmérője).

A dobozba akkor fér bele, ha a doboz hosszúsága, szélessége és magassága is legalább 12 cm. Kocka esetén ez a doboz **éle: 12 cm**.

*A 6 cm a labda sugara (az átmérő fele) — ekkora dobozba nem fér bele.*`
    },
    6: {
      contentSub: '3.2.2',
      thinkingSub: '2.3',
      title: 'Befoglaló kocka — henger',
      difficulty: 5,
      scenario: 'Egy henger átmérője **6 cm**, magassága **6 cm**.',
      question: 'Mekkora a **minimális kocka**, amibe belefér?',
      visual: {
        type: 'box3d',
        box: {
          l: 6,
          w: 6,
          h: 6
        },
        cubeEdge: 6,
        unit: 'cm'
      },
      options: ['3 cm', '6 cm', '9 cm', '12 cm'],
      answer: '6 cm',
      keywords: ['befoglaló test'],
      solution: 'A henger átmérője $= $ magassága $= 6$ cm, ezért egy **6 cm élű kockába** pont belefér.'
    },
    8: {
      contentSub: '3.2.2',
      thinkingSub: '2.3',
      title: 'A legnagyobb henger a kockában',
      difficulty: 5,
      scenario: 'Egy **20 cm** élű kocka alakú dobozba a lehető legnagyobb henger alakú tortát tesszük (a torta talpa a doboz alján fekszik).',
      question: 'Mekkora lehet legfeljebb a torta térfogata? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [5, 1],
              [5, 5],
              [1, 5]
            ],
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'circle',
            c: [3, 3],
            r: 2,
            fill: '#fbcfe8',
            stroke: '#9d174d'
          },
          {
            kind: 'text',
            at: [3, 5.5],
            text: 'felülnézet — 20 cm',
            size: 12
          }
        ]
      },
      options: ['1570 cm³', '6280 cm³', '8000 cm³', '25 120 cm³'],
      answer: '6280 cm³',
      keywords: ['befoglaló test', 'henger', 'kocka'],
      solution: `A legnagyobb henger átmérője és magassága is a kocka éle: $d = 20$ cm, $r = 10$ cm, $m = 20$ cm.

$V = r^2 \\pi \\cdot m \\approx 100 \\cdot 3{,}14 \\cdot 20 = \\mathbf{6280}$ cm³.

*A 8000 cm³ maga a kocka; a 25 120 cm³ a 20 cm-t sugárnak véve jön ki.*`
    }
  }
};
