export default {
  id: 'A-A-23',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Háromszög alakú ágyás',
      difficulty: 5,
      scenario: 'A kert sarkában egy háromszög alakú virágágyás van. Egy kis négyzet **1 m²**.',
      question: 'Mekkora a virágágyás **területe**?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [1, 5]
            ],
            fill: '#bbf7d0',
            stroke: '#166534'
          },
          {
            kind: 'rightAngle',
            at: [1, 1],
            d1: [1, 0],
            d2: [0, 1]
          }
        ]
      },
      options: ['10 m²', '12 m²', '20 m²', '24 m²'],
      answer: '12 m²',
      keywords: ['terület', 'háromszög', 'téglalap fele'],
      solution: `Egészítsük ki a háromszöget téglalappá! A téglalap 6 m hosszú és 4 m magas:
6 · 4 = **24 m²**.

Az átló a téglalapot két egyforma háromszögre vágja, ezért a virágágyás a fele:
24 : 2 = **12 m²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Háromszög területe — virágágyás',
      difficulty: 3,
      scenario: 'Egy háromszög alakú virágágyás alapja **8 m**, hozzá tartozó magassága **5 m**.',
      question: 'Mekkora a **területe**?',
      visual: {
        type: 'triangle',
        type2: 'right',
        base: 8,
        side: 5,
        unit: 'm'
      },
      options: ['13 m²', '20 m²', '40 m²', '80 m²'],
      answer: '20 m²',
      keywords: ['terület', 'háromszög'],
      solution: '$T = \\dfrac{a \\cdot m}{2} = \\dfrac{8 \\cdot 5}{2} = \\mathbf{20}$ m².'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Szegély a háromszög alakú ágyás körül',
      difficulty: 5,
      scenario: 'Egy derékszögű háromszög alakú virágágyás két rövidebb oldala (befogója) **9 m** és **12 m**. Körbe szegélykövet raknak.',
      question: 'Milyen hosszú lesz a szegély?',
      visual: {
        type: 'figure',
        width: 9,
        height: 7,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7.75, 1],
              [1, 6]
            ],
            fill: '#bbf7d0',
            stroke: '#166534'
          },
          {
            kind: 'rightAngle',
            at: [1, 1],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [7.75, 1],
            text: '12 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [1, 6],
            text: '9 m',
            offset: 0.6
          }
        ]
      },
      options: ['21 m', '36 m', '42 m', '54 m'],
      answer: '36 m',
      keywords: ['Pitagorasz-tétel', 'kerület', 'derékszögű háromszög'],
      solution: `**Átfogó:** $c = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15$ m.

**Kerület:** $9 + 12 + 15 = \\mathbf{36}$ m.

*Az 54 a terület ($9 \\cdot 12 : 2 = 54$ m²) — az nem a szegély hossza.*`
    }
  }
};
