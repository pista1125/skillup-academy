export default {
  id: 'A-A-27',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Hatszög alakú asztal',
      difficulty: 3,
      scenario: 'A játszóház asztala **hatszög** alakú, minden oldala **50 cm** hosszú. Körbe akarják ragasztani díszszalaggal.',
      question: 'Milyen hosszú szalag kell?',
      visual: {
        type: 'figure',
        width: 8,
        height: 7,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [7, 3.5],
              [5.5, 6.098],
              [2.5, 6.098],
              [1, 3.5],
              [2.5, 0.902],
              [5.5, 0.902]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'dim',
            from: [2.5, 0.902],
            to: [5.5, 0.902],
            text: '50 cm',
            offset: -0.5
          }
        ]
      },
      options: ['2 m', '2 m 50 cm', '3 m', '3 m 50 cm'],
      answer: '3 m',
      keywords: ['kerület', 'hatszög', 'mértékegység'],
      solution: `A hatszögnek 6 egyforma oldala van: 6 · 50 cm = **300 cm**.

300 cm = **3 m** (mert 100 cm = 1 m).`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Szabályos hatszög kerülete',
      difficulty: 3,
      scenario: 'Egy **méhsejt** szabályos hatszög alakú, oldala **4 mm**.',
      question: 'Mekkora a **kerülete**?',
      visual: {
        type: 'formula',
        text: 'szabályos hatszög, $a = 4$ mm'
      },
      options: ['12 mm', '16 mm', '20 mm', '24 mm'],
      answer: '24 mm',
      keywords: ['kerület', 'sokszög'],
      solution: '$K = 6 \\cdot 4 = \\mathbf{24}$ mm.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Székek a kerek asztal körül',
      difficulty: 5,
      scenario: 'Egy kerek asztal átmérője **1,2 m**. Minden székhez az asztal szélén legalább **50 cm** hely kell.',
      question: 'Legfeljebb hány szék fér az asztal köré? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'circle',
            c: [3, 3],
            r: 2.4,
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'line',
            from: [0.6, 3],
            to: [5.4, 3],
            color: '#92400e',
            dashed: true
          },
          {
            kind: 'text',
            at: [3, 3.4],
            text: '1,2 m'
          }
        ]
      },
      options: ['6', '7', '8', '15'],
      answer: '7',
      keywords: ['kör kerülete', 'lefelé kerekítés'],
      solution: `**Kerület:** $K = d \\cdot \\pi \\approx 1{,}2 \\cdot 3{,}14 = 3{,}768$ m $= 376{,}8$ cm.

**Székek:** $376{,}8 : 50 \\approx 7{,}5$ → legfeljebb **7** szék (fél szék nem fér el).

*A 8 felfelé kerekítés lenne — de akkor egy széknek kevesebb mint 50 cm jutna.*`
    }
  }
};
