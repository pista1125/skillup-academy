export default {
  id: 'A-A-20',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Melyik kert kerítése a legrövidebb?',
      difficulty: 5,
      scenario: 'Három téglalap alakú kertet terveztek. Mindhárom pontosan **12** kis négyzetből áll (egy kis négyzet oldala 1 m).',
      question: 'Melyik kert körbekerítéséhez kell a **legrövidebb** kerítés?',
      visual: {
        type: 'figure',
        width: 13,
        height: 9,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 7],
              [12, 7],
              [12, 8],
              [0, 8]
            ],
            fill: '#bfdbfe',
            label: 'A'
          },
          {
            kind: 'polygon',
            points: [
              [0, 3],
              [6, 3],
              [6, 5],
              [0, 5]
            ],
            fill: '#bbf7d0',
            label: 'B'
          },
          {
            kind: 'polygon',
            points: [
              [8, 0],
              [12, 0],
              [12, 3],
              [8, 3]
            ],
            fill: '#fde68a',
            label: 'C'
          }
        ]
      },
      options: ['A kerté', 'B kerté', 'C kerté', 'Mindhárom kerítés ugyanolyan hosszú.'],
      answer: 'C kerté',
      keywords: ['kerület', 'terület', 'összehasonlítás'],
      solution: `Ugyanakkora a terület, de a kerület különböző lehet!

- **A**: 12 m × 1 m → 12 + 1 + 12 + 1 = **26 m**
- **B**: 6 m × 2 m → 6 + 2 + 6 + 2 = **16 m**
- **C**: 4 m × 3 m → 4 + 3 + 4 + 3 = **14 m**

A **C** kert kerítése a legrövidebb. (Minél „zömökebb” a téglalap, annál rövidebb a kerítése.)`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Téglalap — ismert terület',
      difficulty: 4,
      scenario: 'Egy téglalap **területe 48 m²**, az egyik oldala **6 m**.',
      question: 'Mekkora a **kerülete**?',
      visual: {
        type: 'rectangle',
        widthM: 8,
        heightM: 6,
        label: 'telek',
        fill: '#c9e8b0',
        unit: 'm'
      },
      options: ['14 m', '20 m', '28 m', '48 m'],
      answer: '28 m',
      keywords: ['terület', 'kerület'],
      solution: `Másik oldal: $48 / 6 = 8$ m.

$K = 2 \\cdot (8 + 6) = \\mathbf{28}$ m.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.4',
      title: 'A telek átlója',
      difficulty: 6,
      scenario: 'Egy téglalap alakú telek területe **600 m²**, rövidebb oldala **20 m**. A két szemközti sarok közé locsolócsövet fektetnek.',
      question: 'Legalább milyen hosszú cső kell?',
      options: ['30 m', '≈ 36,1 m', '40 m', '50 m'],
      answer: '≈ 36,1 m',
      keywords: ['Pitagorasz-tétel', 'terület', 'átló'],
      solution: `**Hosszabb oldal:** $600 : 20 = 30$ m.

**Átló:** $\\sqrt{30^2 + 20^2} = \\sqrt{900 + 400} = \\sqrt{1300} \\approx \\mathbf{36{,}1}$ m.

*A 30 m csak a hosszabb oldal, az 50 m a két oldal összege (a kerülő út a telek szélén). Az átló ennél rövidebb, de bármelyik oldalnál hosszabb.*`
    }
  }
};
