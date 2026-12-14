export default {
  id: 'A-T-49',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.5',
      title: 'Ceruza hossza a vonalzón',
      difficulty: 3,
      scenario: 'Bence egy vonalzó mellé tette a ceruzáját a 2-es osztástól indulva. A vonalzón a számok **centimétereket** jelölnek.',
      question: 'Hány centiméter hosszú a ceruza?',
      visual: {
        type: 'figure',
        width: 12,
        height: 3.4,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0.4],
              [12, 0.4],
              [12, 1.5],
              [0, 1.5]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'line',
            from: [0, 1.5],
            to: [0, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [0, 0.85],
            text: '0',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [1, 1.5],
            to: [1, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [1, 0.85],
            text: '1',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [2, 1.5],
            to: [2, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [2, 0.85],
            text: '2',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [3, 1.5],
            to: [3, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [3, 0.85],
            text: '3',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [4, 1.5],
            to: [4, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [4, 0.85],
            text: '4',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [5, 1.5],
            to: [5, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [5, 0.85],
            text: '5',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [6, 1.5],
            to: [6, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [6, 0.85],
            text: '6',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [7, 1.5],
            to: [7, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [7, 0.85],
            text: '7',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [8, 1.5],
            to: [8, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [8, 0.85],
            text: '8',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [9, 1.5],
            to: [9, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [9, 0.85],
            text: '9',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [10, 1.5],
            to: [10, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [10, 0.85],
            text: '10',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [11, 1.5],
            to: [11, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [11, 0.85],
            text: '11',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'line',
            from: [12, 1.5],
            to: [12, 1.15],
            color: '#78350f',
            width: 1.5
          },
          {
            kind: 'text',
            at: [12, 0.85],
            text: '12',
            size: 11,
            color: '#78350f',
            bold: true
          },
          {
            kind: 'polygon',
            points: [
              [2, 1.9],
              [9, 1.9],
              [9, 2.5],
              [2, 2.5]
            ],
            fill: '#fca5a5',
            stroke: '#991b1b'
          },
          {
            kind: 'polygon',
            points: [
              [9, 1.9],
              [10, 2.2],
              [9, 2.5]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'line',
            from: [2, 1.5],
            to: [2, 1.9],
            color: '#ef4444',
            dashed: true,
            width: 1.5
          },
          {
            kind: 'line',
            from: [10, 1.5],
            to: [10, 2.2],
            color: '#ef4444',
            dashed: true,
            width: 1.5
          }
        ]
      },
      options: ['7 cm', '8 cm', '9 cm', '10 cm'],
      answer: '8 cm',
      keywords: ['mérés', 'hosszúság', 'vonalzó'],
      solution: `A ceruza a **2 cm**-es jelnél kezdődik, a hegye pedig a **10 cm**-es jelnél végződik.

A hossza: 10 − 2 = **8 cm**.

*Vigyázz: nem a 0-tól indul, ezért nem 10 cm!*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.3',
      title: 'Rácsos alakzat területe',
      difficulty: 2,
      scenario: 'A rácsos ábrán egy alakzat a beszínezett mezőkből áll.',
      question: 'Hány **rácsegységnyi** a területe?',
      visual: {
        type: 'grid',
        w: 6,
        h: 5,
        shadedCells: [
          [0, 0],
          [1, 0],
          [2, 0],
          [2, 1],
          [2, 2],
          [3, 2],
          [4, 2]
        ]
      },
      options: ['5', '6', '7', '8'],
      answer: '7',
      keywords: ['terület', 'rács'],
      solution: 'A beszínezett mezők száma: **7**.'
    },
    8: {
      contentSub: '3.3.2',
      thinkingSub: '1.2',
      title: 'Takarásban az udvaron',
      difficulty: 3,
      scenario: 'Bújócska közben Márk az **M** pontban áll az udvaron, ahol egy magas, átlátszatlan fészer is található. A négy jelölt pontban egy-egy barátja áll.',
      question: 'Melyik pontban álló barátját **nem látja** Márk a fészer takarása miatt?',
      visual: {
        type: 'figure',
        width: 10,
        height: 6.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.3, 0.3],
              [9.7, 0.3],
              [9.7, 6.2],
              [0.3, 6.2]
            ],
            fill: '#f8fafc',
            stroke: '#94a3b8'
          },
          {
            kind: 'polygon',
            points: [
              [4, 2.5],
              [6, 2.5],
              [6, 4.5],
              [4, 4.5]
            ],
            fill: '#cbd5e1',
            stroke: '#334155',
            label: 'Fészer'
          },
          {
            kind: 'point',
            at: [1, 1],
            label: 'M',
            color: '#dc2626'
          },
          {
            kind: 'point',
            at: [2.8, 5.2],
            label: 'A',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [8.5, 5],
            label: 'B',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [8.5, 1.5],
            label: 'C',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [5, 1.2],
            label: 'D',
            color: '#2563eb'
          }
        ]
      },
      options: ['A pont', 'B pont', 'C pont', 'D pont'],
      answer: 'B pont',
      keywords: ['látószög', 'belátható terület', 'takarás'],
      solution: `A fény egyenes vonalban terjed: Márk pontosan azokat a pontokat látja, amelyekhez az **M** pontból húzott egyenes szakasz nem metszi a fészert.

- Az **A**, **C** és **D** pontokhoz húzott egyenes szakasz elkerüli a fészert, tehát Márk látja őket.
- Az **M** pontot a **B** ponttal összekötő egyenes áthalad a fészeren, ezért a **B pont** takarásban van.`
    }
  }
};
