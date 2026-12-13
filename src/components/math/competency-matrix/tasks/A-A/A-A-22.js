export default {
  id: 'A-A-22',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'A ház homlokzata',
      difficulty: 6,
      scenario: 'Egy kerti ház elejét (homlokzatát) négyzethálóra rajzoltuk. Egy kis négyzet **1 m²**. A tető ferde vonalai átlósan vágják ketté a kis négyzeteket.',
      question: 'Mekkora a homlokzat **területe**?',
      visual: {
        type: 'figure',
        width: 6,
        height: 8,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [5, 1],
              [5, 5],
              [3, 7],
              [1, 5]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          }
        ]
      },
      options: ['18 m²', '20 m²', '22 m²', '24 m²'],
      answer: '20 m²',
      keywords: ['terület', 'átdarabolás', 'fél négyzet'],
      solution: `**A fal:** 4 · 4 = **16 m²**.

**A tető:** egy 4 m széles, 2 m magas téglalapnak (4 · 2 = 8 négyzet) éppen a **fele**, mert a ferde vonalak a kis négyzeteket átlósan felezik. A két „levágott” sarok összeillesztve kiadja a hiányzó felet.
8 : 2 = **4 m²**.

**Összesen:** 16 + 4 = **20 m²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Fenyőfa tetőszerkezet',
      difficulty: 4,
      scenario: 'Egy faház tetejének homlokzati háromszöge **egyenlő szárú**. Alapja **8 m**, magassága **3 m**.',
      question: 'Mekkora a homlokzat területe?',
      visual: {
        type: 'triangle',
        base: 8,
        side: 5,
        height: 3,
        unit: 'm'
      },
      options: ['8 m²', '12 m²', '16 m²', '24 m²'],
      answer: '12 m²',
      keywords: ['terület', 'háromszög'],
      solution: `**Képlet:** $T = \\dfrac{a \\cdot m}{2}$, ahol $a$ az alap, $m$ a magasság.

$T = \\dfrac{8 \\cdot 3}{2} = \\dfrac{24}{2} = \\mathbf{12}$ m².`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Ötszög alakú homlokzat',
      difficulty: 4,
      scenario: 'Egy csűr homlokzata egy **8 m** széles, **5 m** magas téglalapból és a tetején egy **8 m** alapú, **3 m** magas háromszögből áll.',
      question: 'Mekkora a homlokzat területe?',
      visual: {
        type: 'figure',
        width: 10,
        height: 9.4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.6],
              [9, 0.6],
              [9, 5.6],
              [5, 8.6],
              [1, 5.6]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          },
          {
            kind: 'line',
            from: [1, 5.6],
            to: [9, 5.6],
            color: '#9a3412',
            dashed: true
          },
          {
            kind: 'line',
            from: [5, 8.6],
            to: [5, 5.6],
            color: '#334155',
            dashed: true
          },
          {
            kind: 'dim',
            from: [1, 0.6],
            to: [9, 0.6],
            text: '8 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [9, 0.6],
            to: [9, 5.6],
            text: '5 m',
            offset: -0.6
          },
          {
            kind: 'dim',
            from: [5, 5.6],
            to: [5, 8.6],
            text: '3 m',
            offset: 0.55
          }
        ]
      },
      options: ['46 m²', '52 m²', '58 m²', '64 m²'],
      answer: '52 m²',
      keywords: ['terület', 'összetett alakzat', 'háromszög'],
      solution: `- téglalap: $8 \\cdot 5 = 40$ m²,
- háromszög: $\\dfrac{8 \\cdot 3}{2} = 12$ m².

Összesen $40 + 12 = \\mathbf{52}$ m².

*A 64 m² a háromszög felezése nélkül jönne ki.*`
    }
  }
};
