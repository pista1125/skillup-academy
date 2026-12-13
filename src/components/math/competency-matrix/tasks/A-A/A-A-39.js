export default {
  id: 'A-A-39',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '2.3',
      title: 'Kockaháló kartonból',
      difficulty: 5,
      scenario: 'Andris egy kocka hálóját vágta ki kartonból. A háló minden négyzete **4 cm** oldalú.',
      question: 'Mekkora kartonra volt szükség (csak a háló területe)?',
      visual: {
        type: 'figure',
        width: 5,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 1],
              [3, 1],
              [3, 2],
              [2, 2]
            ],
            fill: '#bae6fd'
          },
          {
            kind: 'polygon',
            points: [
              [2, 2],
              [3, 2],
              [3, 3],
              [2, 3]
            ],
            fill: '#bae6fd'
          },
          {
            kind: 'polygon',
            points: [
              [2, 3],
              [3, 3],
              [3, 4],
              [2, 4]
            ],
            fill: '#bae6fd'
          },
          {
            kind: 'polygon',
            points: [
              [2, 4],
              [3, 4],
              [3, 5],
              [2, 5]
            ],
            fill: '#bae6fd'
          },
          {
            kind: 'polygon',
            points: [
              [1, 3],
              [2, 3],
              [2, 4],
              [1, 4]
            ],
            fill: '#bae6fd'
          },
          {
            kind: 'polygon',
            points: [
              [3, 3],
              [4, 3],
              [4, 4],
              [3, 4]
            ],
            fill: '#bae6fd'
          },
          {
            kind: 'dim',
            from: [2, 1],
            to: [3, 1],
            text: '4 cm',
            offset: -0.45
          }
        ]
      },
      options: ['24 cm²', '64 cm²', '96 cm²', '144 cm²'],
      answer: '96 cm²',
      keywords: ['háló', 'kocka', 'terület'],
      solution: `A kocka hálója **6** egyforma négyzetből áll.

Egy négyzet területe: 4 · 4 = **16 cm²**.

A teljes háló: 6 · 16 = **96 cm²**.

*A 24 a háló 6 négyzetének kerülete lenne (6 · 4) — ez nem terület.*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Kocka felszíne — hálóból',
      difficulty: 3,
      scenario: 'Egy kocka éle **6 cm**.',
      question: 'Mekkora a **teljes felszíne**?',
      visual: {
        type: 'box3d',
        box: {
          l: 6,
          w: 6,
          h: 6
        },
        cubeEdge: 6,
        unit: 'cm'
      },
      options: ['36 cm²', '72 cm²', '216 cm²', '144 cm²'],
      answer: '216 cm²',
      keywords: ['felszín', 'kocka'],
      solution: '$A = 6 \\cdot a^2 = 6 \\cdot 36 = \\mathbf{216}$ cm².'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'A kocka felszínéből a térfogat',
      difficulty: 5,
      scenario: 'Egy kocka alakú díszdoboz bevonásához pontosan **150 cm²** anyag kellett (a teljes felszín).',
      question: 'Mekkora a doboz térfogata?',
      options: ['25 cm³', '125 cm³', '150 cm³', '750 cm³'],
      answer: '125 cm³',
      keywords: ['kocka', 'felszín', 'térfogat'],
      solution: `A kocka 6 egybevágó négyzetlapból áll: egy lap $150 : 6 = 25$ cm², így az él $a = 5$ cm.

$V = a^3 = 5^3 = \\mathbf{125}$ cm³.

*A 25 egy lap területe (cm²-ben), nem térfogat; a 750 a felszín és az él szorzata, aminek nincs értelme.*`
    }
  }
};
