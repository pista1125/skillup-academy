export default {
  id: 'A-A-01',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Virágágyás a négyzethálón',
      difficulty: 3,
      scenario: 'Panni négyzethálós lapra rajzolta le a kert új virágágyását. Egy kis négyzet a valóságban **1 m²**.',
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
              [7, 3],
              [4, 3],
              [4, 5],
              [1, 5]
            ],
            fill: '#bbf7d0',
            stroke: '#166534'
          }
        ]
      },
      options: ['14 m²', '16 m²', '18 m²', '20 m²'],
      answer: '18 m²',
      keywords: ['terület', 'lefedés', 'négyzetháló'],
      solution: `Bontsuk két téglalapra a virágágyást!

- alsó rész: 6 négyzet hosszú, 2 sor → 6 · 2 = 12 négyzet
- felső rész: 3 négyzet hosszú, 2 sor → 3 · 2 = 6 négyzet

Összesen 12 + 6 = **18 négyzet**, vagyis **18 m²**.

*Vigyázz: a 20 a körülötte futó vonal hossza (kerület), nem a terület!*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'L-alak területe',
      difficulty: 4,
      scenario: 'Egy telek alakja "L"-betűt formáz, a méretek a rajzon láthatók.',
      question: 'Mekkora a telek **területe**?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 10,
          h: 8
        },
        cut: {
          w: 4,
          h: 3
        },
        unit: 'm'
      },
      options: ['56 m²', '68 m²', '72 m²', '80 m²'],
      answer: '68 m²',
      keywords: ['terület', 'átdarabolás'],
      solution: `**Két téglalapra bontás:**

$T_\\text{nagy} = 10 \\cdot 8 = 80$ m²
$T_\\text{kivágott} = 4 \\cdot 3 = 12$ m²

**L-alak területe:** $80 - 12 = \\mathbf{68}$ m².`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.4',
      title: 'L alakú medence',
      difficulty: 5,
      scenario: 'Egy kerti medence alaprajza L alakú (a méretek a rajzon). A medence mindenhol **1,4 m** mély, függőleges falú.',
      question: 'Hány m³ víz fér a medencébe, ha színültig töltik?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 12,
          h: 8
        },
        cut: {
          w: 5,
          h: 3
        },
        unit: 'm'
      },
      options: ['81 m³', '113,4 m³', '121,5 m³', '134,4 m³'],
      answer: '113,4 m³',
      keywords: ['hasáb', 'térfogat', 'L alakú alaprajz'],
      solution: `**Alaplap (L alak):** a $12 \\times 8$-as téglalapból hiányzik egy $5 \\times 3$-as:
$T = 12 \\cdot 8 - 5 \\cdot 3 = 96 - 15 = 81$ m².

**Térfogat (hasáb):** $V = T \\cdot m = 81 \\cdot 1{,}4 = \\mathbf{113{,}4}$ m³.

*A 134,4 m³ akkor jönne ki, ha elfelejtenénk levonni a hiányzó sarkot.*`
    }
  }
};
