export default {
  id: 'A-T-20',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Kishajó vitorlájának kerülete',
      difficulty: 2,
      scenario: 'Egy kishajó háromszög alakú vitorlájának alsó éle **6 m**, a másik két oldala egyenként **5 m** hosszú.',
      question: 'Mekkora a vitorla **kerülete**?',
      visual: {
        type: 'triangle',
        base: 6,
        side: 5,
        unit: 'm'
      },
      options: ['11 m', '15 m', '16 m', '30 m'],
      answer: '16 m',
      keywords: ['kerület', 'háromszög'],
      solution: `Összeadjuk a háromszög három oldalának hosszát:

6 + 5 + 5 = **16 m**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Háromszög kerülete — vitorla',
      difficulty: 2,
      scenario: 'Egy vitorla egyenlő szárú háromszög alakú, az alapja **4 m**, a szárai egyaránt **5 m**.',
      question: 'Mekkora a vitorla **kerülete**?',
      visual: {
        type: 'triangle',
        type2: 'isosceles',
        base: 4,
        side: 5,
        unit: 'm'
      },
      options: ['9 m', '13 m', '14 m', '20 m'],
      answer: '14 m',
      keywords: ['kerület', 'háromszög'],
      solution: '$K = 4 + 5 + 5 = \\mathbf{14}$ m.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Derékszögű vitorla átfogója',
      difficulty: 3,
      scenario: 'Egy vitorlás hajó derékszögű háromszög alakú vitorlájának két befogója **5 m** és **12 m**.',
      question: 'Milyen hosszú a vitorla leghosszabb éle (az átfogója)?',
      visual: {
        type: 'figure',
        width: 9,
        height: 6.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.5, 0.8],
              [7.5, 0.8],
              [1.5, 5.8]
            ],
            fill: '#e0f2fe',
            stroke: '#0369a1'
          },
          {
            kind: 'rightAngle',
            at: [1.5, 0.8],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [1.5, 0.8],
            to: [7.5, 0.8],
            text: '12 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [1.5, 5.8],
            to: [1.5, 0.8],
            text: '5 m',
            offset: -0.5
          },
          {
            kind: 'dim',
            from: [7.5, 0.8],
            to: [1.5, 5.8],
            text: '?',
            offset: -0.5
          }
        ]
      },
      options: ['13 m', '15 m', '17 m', '30 m'],
      answer: '13 m',
      keywords: ['Pitagorasz-tétel', 'átfogó', 'derékszögű háromszög'],
      solution: `Pitagorasz-tétellel az átfogó ($c$):
$c = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = \\mathbf{13}$ m.

*A 17 m a két befogó összege ($5 + 12$), a 30 pedig a vitorla területe m²-ben.*`
    }
  }
};
