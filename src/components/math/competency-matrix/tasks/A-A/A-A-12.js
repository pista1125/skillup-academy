export default {
  id: 'A-A-12',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '2.2',
      title: 'Háromszögek egy háromszögben',
      difficulty: 5,
      scenario: 'Egy nagy háromszög csúcsából két egyenes szakaszt húztunk le az alsó oldalra.',
      question: 'Hány **háromszög** látható összesen az ábrán?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.5],
              [7, 0.5],
              [4, 4.5]
            ],
            fill: '#e0e7ff',
            stroke: '#3730a3'
          },
          {
            kind: 'line',
            from: [4, 4.5],
            to: [3, 0.5],
            color: '#3730a3'
          },
          {
            kind: 'line',
            from: [4, 4.5],
            to: [5, 0.5],
            color: '#3730a3'
          }
        ]
      },
      options: ['3', '4', '5', '6'],
      answer: '6',
      keywords: ['háromszög', 'számlálás', 'rendszerezés'],
      solution: `Számoljunk rendszeresen!

- **1 részből** álló háromszög: 3 db (bal, közép, jobb)
- **2 részből** álló: 2 db (bal + közép, közép + jobb)
- **3 részből** álló: 1 db (az egész nagy háromszög)

Összesen 3 + 2 + 1 = **6 háromszög**.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Tetőépítés — háromszög',
      difficulty: 5,
      scenario: 'Egy tetőszerkezet **egyenlő szárú háromszög** alakú. Az alap **6 m**, a kerülete **16 m**.',
      question: 'Milyen hosszú egy **szár**?',
      visual: {
        type: 'triangle',
        type2: 'isosceles',
        base: 6,
        side: 5,
        unit: 'm'
      },
      options: ['3 m', '4 m', '5 m', '10 m'],
      answer: '5 m',
      keywords: ['kerület', 'egyenletmegoldás', 'háromszög'],
      solution: `**Lépések:**

1. $K = \\text{alap} + 2 \\cdot \\text{szár}$.
2. $16 = 6 + 2s \\Rightarrow 2s = 10$.
3. $s = \\mathbf{5}$ m.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'A nyeregtető szára',
      difficulty: 4,
      scenario: 'Egy ház **8 m** széles, a nyeregtető gerince **3 m**-rel van a padlásfödém fölött, pontosan középen. A tető két oldala egyforma hosszú (egyenlő szárú háromszög).',
      question: 'Milyen hosszú a tető egyik ferde oldala (szára)?',
      visual: {
        type: 'figure',
        width: 10,
        height: 4.6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.6],
              [9, 0.6],
              [5, 3.6]
            ],
            fill: '#fecaca',
            stroke: '#991b1b'
          },
          {
            kind: 'line',
            from: [5, 3.6],
            to: [5, 0.6],
            color: '#334155',
            dashed: true
          },
          {
            kind: 'rightAngle',
            at: [5, 0.6],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [1, 0.6],
            to: [9, 0.6],
            text: '8 m',
            offset: -0.4
          },
          {
            kind: 'dim',
            from: [5, 0.6],
            to: [5, 3.6],
            text: '3 m',
            offset: 0.55
          },
          {
            kind: 'dim',
            from: [5, 3.6],
            to: [9, 0.6],
            text: '?',
            offset: 0.45
          }
        ]
      },
      options: ['4 m', '5 m', '7 m', '≈ 8,5 m'],
      answer: '5 m',
      keywords: ['Pitagorasz-tétel', 'egyenlő szárú háromszög', 'magasság'],
      solution: `A magasság az alapot felezi: a derékszögű háromszög befogói $8 : 2 = 4$ m és $3$ m.

$a = \\sqrt{4^2 + 3^2} = \\sqrt{25} = \\mathbf{5}$ m.

*A ≈ 8,5 m ($\\sqrt{8^2 + 3^2}$) akkor jön ki, ha elfelejtjük felezni az alapot.*`
    }
  }
};
