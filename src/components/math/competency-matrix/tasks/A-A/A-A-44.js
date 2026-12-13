export default {
  id: 'A-A-44',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Nyíl alakú tábla',
      difficulty: 6,
      scenario: 'Egy nyíl alakú útjelző táblát négyzethálóra rajzoltunk. Egy kis négyzet **1 dm²**. A nyíl hegyének ferde oldalai átlósan felezik a kis négyzeteket.',
      question: 'Mekkora a tábla területe?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 2],
              [4, 2],
              [4, 1],
              [6, 3],
              [4, 5],
              [4, 4],
              [1, 4]
            ],
            fill: '#86efac',
            stroke: '#166534'
          }
        ]
      },
      options: ['8 dm²', '10 dm²', '12 dm²', '14 dm²'],
      answer: '10 dm²',
      keywords: ['terület', 'átdarabolás', 'fél négyzet'],
      solution: `**A nyíl szára:** 3 · 2 = **6** egész négyzet.

**A nyíl hegye:** egy 2 négyzet széles, 4 négyzet magas téglalapnak (8 négyzet) a fele, mert a ferde oldalak a négyzeteket átlósan vágják:
8 : 2 = **4** négyzet.

**Összesen:** 6 + 4 = **10 dm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Rácsos alak területe',
      difficulty: 4,
      scenario: 'Az alábbi rácson egy U-alakú mező látható.',
      question: 'Hány rácsegységnyi a területe?',
      visual: {
        type: 'grid',
        w: 6,
        h: 5,
        shadedCells: [
          [0, 0],
          [1, 0],
          [2, 0],
          [3, 0],
          [4, 0],
          [0, 1],
          [4, 1],
          [0, 2],
          [4, 2]
        ]
      },
      options: ['8', '9', '10', '12'],
      answer: '9',
      keywords: ['terület', 'rács'],
      solution: 'Számlálás: 5 + 2 + 2 = **9** rácsegység.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Ferde háromszög a rácson',
      difficulty: 6,
      scenario: 'Egy háromszög alakú telek csúcsai a rácson: $(0; 0)$, $(6; 2)$ és $(2; 5)$. Egy egység **10 m**.',
      question: 'Mekkora a telek területe?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.5],
              [6.5, 2.5],
              [2.5, 5.5]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          }
        ]
      },
      options: ['1300 m²', '1500 m²', '1700 m²', '3000 m²'],
      answer: '1300 m²',
      keywords: ['terület', 'kiegészítés téglalappá', 'rács'],
      solution: `Foglaljuk téglalapba: $6 \\times 5 = 30$ egység². Vonjuk le a három derékszögű „sarok” háromszöget:

- $\\dfrac{6 \\cdot 2}{2} = 6$,
- $\\dfrac{4 \\cdot 3}{2} = 6$,
- $\\dfrac{2 \\cdot 5}{2} = 5$.

$T = 30 - 17 = 13$ egység². Egy egység² $= 10 \\cdot 10 = 100$ m², így $\\mathbf{1300}$ m².

*A 1700 m² a levágott részek összege, nem a telek.*`
    }
  }
};
