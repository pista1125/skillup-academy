export default {
  id: 'A-A-15',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Parketta a gyerekszobában',
      difficulty: 4,
      scenario: 'A gyerekszoba téglalap alakú: **4 m** hosszú és **3 m** széles. A parkettalapok olyan méretűek, hogy **1 m²** lefedéséhez **2** lap kell.',
      question: 'Hány parkettalap kell a teljes padlóhoz?',
      visual: {
        type: 'rectangle',
        widthM: 4,
        heightM: 3,
        label: 'gyerekszoba',
        fill: '#fde68a'
      },
      options: ['12', '14', '24', '28'],
      answer: '24',
      keywords: ['terület', 'lefedés'],
      solution: `A padló területe: 4 · 3 = **12 m²**.

Minden négyzetméterhez 2 lap kell: 12 · 2 = **24 lap**.

*A 14 a szoba kerülete lenne (4 + 3 + 4 + 3), az nem segít.*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Parketta burkolás',
      difficulty: 4,
      scenario: 'Egy **6 m × 4 m**-es szobát **50 cm × 50 cm**-es parkettalapokkal burkolunk.',
      question: 'Hány parkettalap kell?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 4,
        label: 'szoba',
        fill: '#fff0a0',
        unit: 'm'
      },
      options: ['48', '80', '96', '100'],
      answer: '96',
      keywords: ['burkolás', 'terület', 'átváltás'],
      solution: `**Lépések:**

1. Szoba területe: $6 \\cdot 4 = 24$ m².
2. Egy parketta: $0{,}5 \\cdot 0{,}5 = 0{,}25$ m².
3. Darabszám: $\\dfrac{24}{0{,}25} = \\mathbf{96}$ db.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Laminált padló csomagban',
      difficulty: 4,
      scenario: 'A nappali padlója **4,2 m × 3,5 m**-es téglalap. A laminált padlót csomagban árulják, egy csomag **2,2 m²**-t fed le.',
      question: 'Legalább hány csomagot kell venni?',
      visual: {
        type: 'rectangle',
        widthM: 4.2,
        heightM: 3.5,
        label: 'nappali',
        fill: '#fde68a'
      },
      options: ['6', '7', '8', '15'],
      answer: '7',
      keywords: ['terület', 'felfelé kerekítés'],
      solution: `**Terület:** $4{,}2 \\cdot 3{,}5 = 14{,}7$ m².

**Csomagok:** $14{,}7 : 2{,}2 \\approx 6{,}68$ → 6 csomag kevés, **7** kell.`
    }
  }
};
