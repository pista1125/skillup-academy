export default {
  id: 'A-A-06',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Falfestés ajtóval',
      difficulty: 4,
      scenario: 'A kamra egyik fala **5 m** széles és **3 m** magas. A falban van egy ajtó, amely **1 m** széles és **2 m** magas. Az ajtót nem festik be.',
      question: 'Hány **négyzetméter** falat kell befesteni?',
      visual: {
        type: 'figure',
        width: 5,
        height: 3,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [5, 0],
              [5, 3],
              [0, 3]
            ],
            fill: '#fef9c3',
            stroke: '#854d0e'
          },
          {
            kind: 'polygon',
            points: [
              [3, 0],
              [4, 0],
              [4, 2],
              [3, 2]
            ],
            fill: '#a16207',
            stroke: '#713f12',
            label: 'ajtó'
          },
          {
            kind: 'dim',
            from: [0, 3],
            to: [5, 3],
            text: '5 m',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [0, 0],
            to: [0, 3],
            text: '3 m',
            offset: 0.6
          }
        ]
      },
      options: ['13 m²', '15 m²', '16 m²', '17 m²'],
      answer: '13 m²',
      keywords: ['terület', 'téglalap', 'kivonás'],
      solution: `Az egész fal: 5 · 3 = **15 m²** (15 kis négyzet).

Az ajtó: 1 · 2 = **2 m²**.

Befestendő: 15 − 2 = **13 m²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Festés — fal területe',
      difficulty: 3,
      scenario: 'Egy szoba falának mérete **4 m × 3 m**. A falon egy **2 m × 1 m**-es ablak van, amelyet **nem** kell festeni.',
      question: 'Mekkora felületet kell **befesteni**?',
      visual: {
        type: 'rectangle',
        widthM: 4,
        heightM: 3,
        label: 'fal',
        fill: '#e8d8a0',
        unit: 'm'
      },
      options: ['8 m²', '10 m²', '12 m²', '14 m²'],
      answer: '10 m²',
      keywords: ['terület', 'kivonás', 'festés'],
      solution: `**Lépések:**

1. Fal területe: $4 \\cdot 3 = 12$ m².
2. Ablak területe: $2 \\cdot 1 = 2$ m².
3. Festendő felület: $12 - 2 = \\mathbf{10}$ m².`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.4',
      title: 'Festék a szobához',
      difficulty: 7,
      scenario: 'Egy szoba alapja **5 m × 4 m**, belmagassága **2,6 m**. A négy falat két rétegben festik (a mennyezetet nem). Az ajtó és az ablak együtt **4,2 m²**, ezeket nem festik. **1 liter** festék **8 m²**-re elég, a festéket **2,5 literes** dobozokban árulják.',
      question: 'Legalább hány doboz festéket kell venni?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 4,
          h: 2.6
        },
        cubeEdge: null,
        unit: 'm'
      },
      options: ['3 doboz', '4 doboz', '5 doboz', '7 doboz'],
      answer: '5 doboz',
      keywords: ['felszín', 'téglatest', 'felfelé kerekítés'],
      solution: `**Falak:** a négy fal együtt egy téglalap, amelynek hossza a szoba kerülete:
$2 \\cdot (5 + 4) \\cdot 2{,}6 = 18 \\cdot 2{,}6 = 46{,}8$ m².

**Festendő:** $46{,}8 - 4{,}2 = 42{,}6$ m², két rétegben $85{,}2$ m².

**Festék:** $85{,}2 : 8 = 10{,}65$ liter.

**Dobozok:** $10{,}65 : 2{,}5 = 4{,}26$ — a 4 doboz nem elég, ezért **5 doboz** kell.

*3 doboz jönne ki egy réteggel, 7 a mennyezettel együtt.*`
    }
  }
};
