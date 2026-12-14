export default {
  id: 'A-T-29',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'L alakú terasz területe',
      difficulty: 3,
      scenario: 'A terasz alaprajza négyzethálón látható. Egy kis négyzet a valóságban **1 m²**-t jelent.',
      question: 'Mekkora a terasz **területe**?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [6, 1],
              [6, 3],
              [3, 3],
              [3, 5],
              [1, 5]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          }
        ]
      },
      options: ['12 m²', '14 m²', '16 m²', '18 m²'],
      answer: '14 m²',
      keywords: ['terület', 'L-alak', 'négyzetháló'],
      solution: `Osszuk két téglalapra a teraszt!

- alsó rész: 5 · 2 = **10 m²**
- felső rész: 2 · 2 = **4 m²**

Összesen: 10 + 4 = **14 m²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'L-alak területe — kis telek',
      difficulty: 3,
      scenario: 'Egy L-alakú telek külső mérete **6 m × 4 m**, a kivágott sarok **2 m × 2 m**.',
      question: 'Mekkora a telek területe?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 6,
          h: 4
        },
        cut: {
          w: 2,
          h: 2
        },
        unit: 'm'
      },
      options: ['12 m²', '20 m²', '24 m²', '28 m²'],
      answer: '20 m²',
      keywords: ['terület', 'L-alak'],
      solution: '$T = 6 \\cdot 4 - 2 \\cdot 2 = 24 - 4 = \\mathbf{20}$ m².'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.5',
      title: 'Előszobaszőnyeg területe négyzetméterben',
      difficulty: 3,
      scenario: 'Egy téglalap alakú előszobaszőnyeg **300 cm** hosszú és **150 cm** széles.',
      question: 'Hány **m²** a szőnyeg területe?',
      visual: {
        type: 'rectangle',
        widthM: 300,
        heightM: 150,
        unit: 'cm',
        label: 'Előszobaszőnyeg',
        fill: '#fde68a'
      },
      options: ['0,45 m²', '4,5 m²', '45 m²', '450 m²'],
      answer: '4,5 m²',
      keywords: ['terület', 'mértékegység-váltás', 'téglalap'],
      solution: `Érdemes először méterre átváltani az oldalakat ($1\\text{ m} = 100\\text{ cm}$):

$300\\text{ cm} = 3\\text{ m}$ és $150\\text{ cm} = 1{,}5\\text{ m}$.

Így a terület: $T = 3 \\cdot 1{,}5 = \\mathbf{4{,}5}$ m².

*Másik út:* $300 \\cdot 150 = 45\\,000\\text{ cm}^2$, és mivel $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, ezért $45\\,000 : 10\\,000 = 4{,}5\\text{ m}^2$. A 450 m² hibásan 100-as váltószámmal számol.`
    }
  }
};
