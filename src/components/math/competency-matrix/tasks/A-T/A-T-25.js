export default {
  id: 'A-T-25',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Derékszögek a négyszögben',
      difficulty: 3,
      scenario: 'Az ábrán egy kék négyszöget rajzoltunk a négyzethálóra.',
      question: 'Hány **derékszöge** van ennek a négyszögnek?',
      visual: {
        type: 'figure',
        width: 7,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [6, 1],
              [4, 4],
              [1, 4]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          }
        ]
      },
      options: ['1 db', '2 db', '3 db', '4 db'],
      answer: '2 db',
      keywords: ['derékszög', 'négyszög', 'sokszög'],
      solution: `A négyzetháló vonalai pontosan derékszögben találkoznak.

A bal alsó és a bal felső sarokban az oldalak a rácsvonalak mentén futnak, így ez **2 derékszög**. A jobb oldali ferde oldal egyik végén sem zár be derékszöget.

A négyszögnek tehát **2 db** derékszöge van.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Négyzet szöge',
      difficulty: 1,
      scenario: 'Egy négyzet minden szöge egyenlő.',
      question: 'Mekkora egy szöge?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 6,
        label: 'négyzet',
        fill: '#ffe8b0',
        unit: 'cm'
      },
      options: ['45°', '60°', '90°', '120°'],
      answer: '90°',
      keywords: ['szög', 'négyzet'],
      solution: 'A négyzet **derékszögű** sokszög, minden szöge $\\mathbf{90°}$.'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Fakocka felszíne',
      difficulty: 4,
      scenario: 'Egy **5 cm** élű tömör fakocka minden lapját lefestik.',
      question: 'Mekkora felületet (felszínt) festenek be összesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 5,
          h: 5
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['25 cm²', '100 cm²', '125 cm²', '150 cm²'],
      answer: '150 cm²',
      keywords: ['kocka felszíne', 'négyzet területe'],
      solution: `A kockának **6 egybevágó négyzetlapja** van.

Egy lap területe: $5 \\cdot 5 = 25$ cm².

A teljes felszín:
$A = 6 \\cdot 25 = \\mathbf{150}$ cm².

*A 125 a kocka térfogata cm³-ben ($5^3$), a 100 cm² pedig csak 4 oldallap területe.*`
    }
  }
};
