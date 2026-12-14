export default {
  id: 'A-K-22',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '3.5',
      title: 'Igaz vagy hamis a négyszögekről?',
      difficulty: 4,
      scenario: 'Négy tanuló állítást mondott a négyzetről és a téglalapról.',
      question: 'Melyik állítás **hamis**?',
      visual: {
        type: 'figure',
        width: 9,
        height: 4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [3, 1],
              [3, 3],
              [1, 3]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af',
            label: 'négyzet'
          },
          {
            kind: 'polygon',
            points: [
              [4.5, 1],
              [8, 1],
              [8, 3],
              [4.5, 3]
            ],
            fill: '#dcfce7',
            stroke: '#166534',
            label: 'téglalap'
          }
        ]
      },
      options: [
        'A négyzetnek minden szöge derékszög.',
        'A téglalap szemközti oldalai egyenlő hosszúak.',
        'Minden téglalap egyben négyzet is.',
        'Minden négyzet egyben téglalap is.'
      ],
      answer: 'Minden téglalap egyben négyzet is.',
      keywords: ['négyzet', 'téglalap', 'állítás értékelése'],
      solution: `Nézzük meg, mit jelent a két fogalom!

- **Téglalap:** olyan négyszög, amelynek minden szöge derékszög (szemközti oldalai egyenlők).
- **Négyzet:** olyan téglalap, amelynek **minden oldala egyenlő** hosszú.

Ezért minden négyzet téglalap is, de **nem minden téglalap négyzet** (például a képen látható téglalap hosszabbik oldala nagyobb a rövidebbnél).

A hamis állítás tehát: **Minden téglalap egyben négyzet is.**`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '3.2',
      title: 'Háromszög típusa szög alapján',
      difficulty: 6,
      scenario: 'Egy háromszög két szöge **30°** és **60°**.',
      question: 'Milyen típusú háromszög ez (szög szerint)?',
      visual: {
        type: 'triangle',
        type2: 'right',
        base: 6,
        side: 5,
        unit: 'cm'
      },
      options: ['Hegyesszögű', 'Derékszögű', 'Tompaszögű', 'Szabályos'],
      answer: 'Derékszögű',
      keywords: ['szög', 'háromszög'],
      solution: 'A harmadik szög: $180° - 30° - 60° = 90°$. A háromszög **derékszögű**.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '3.2',
      title: 'Háromszög szögei egyenlettel',
      difficulty: 5,
      scenario: 'Egy háromszög belső szögei között az alábbi összefüggések érvényesek: a $\\beta$ szög **kétszerese** az $\\alpha$ szögnek, a $\\gamma$ szög pedig **15°-kal nagyobb** a $\\beta$ szögnél.',
      question: 'Mekkora a háromszög legnagyobb belső szöge, és milyen típusú a háromszög a szögei alapján?',
      visual: {
        type: 'figure',
        width: 9,
        height: 5.2,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [8, 1],
              [5.8, 4.5]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [2.2, 1.35],
            text: 'α',
            size: 14,
            color: '#1e40af'
          },
          {
            kind: 'text',
            at: [7, 1.35],
            text: '2α',
            size: 13,
            color: '#1e40af'
          },
          {
            kind: 'text',
            at: [5.5, 3.7],
            text: '2α + 15°',
            size: 12,
            color: '#b91c1c'
          }
        ]
      },
      options: ['66°, hegyesszögű', '81°, hegyesszögű', '90°, derékszögű', '93°, tompaszögű'],
      answer: '81°, hegyesszögű',
      keywords: ['háromszög szögösszege', 'egyenlet', 'háromszögek osztályozása'],
      solution: `A háromszög belső szögeinek összege $180^\\circ$:
$\\alpha + 2\\alpha + (2\\alpha + 15^\\circ) = 180^\\circ$
$5\\alpha + 15^\\circ = 180^\\circ$
$5\\alpha = 165^\\circ \\Rightarrow \\alpha = 33^\\circ$.

A másik két szög:
- $\\beta = 2 \\cdot 33^\\circ = 66^\\circ$,
- $\\gamma = 66^\\circ + 15^\\circ = \\mathbf{81^\\circ}$.

Mivel a legnagyobb szög $81^\\circ < 90^\\circ$, a háromszög **hegyesszögű**.

*A 93° akkor jön ki, ha a 15°-ot kivonás helyett hozzáadjuk a 180°-hoz ($5\\alpha = 195^\\circ \\Rightarrow \\alpha = 39^\\circ$).*`
    }
  }
};
