export default {
  id: 'A-A-31',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Háromszög alakú zászló',
      difficulty: 3,
      scenario: 'A sportnapra háromszög alakú zászlócskákat varrnak. Egy zászló mindhárom oldala **egyforma hosszú**, és a zászló körül varrt szegély **36 cm**.',
      question: 'Milyen hosszú a zászló egy oldala?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.6],
              [5, 0.6],
              [3, 4.06]
            ],
            fill: '#fecaca',
            stroke: '#b91c1c'
          }
        ]
      },
      options: ['9 cm', '12 cm', '18 cm', '33 cm'],
      answer: '12 cm',
      keywords: ['kerület', 'háromszög', 'osztás'],
      solution: `A szegély a háromszög kerülete: a három oldal együtt 36 cm.

Mivel mindhárom oldal egyforma: 36 : 3 = **12 cm**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Szabályos háromszög — kerület/oldal',
      difficulty: 3,
      scenario: 'Egy szabályos (egyenlő oldalú) háromszög kerülete **27 cm**.',
      question: 'Mekkora egy oldala?',
      visual: {
        type: 'triangle',
        type2: 'equilateral',
        base: 9,
        side: 9,
        unit: 'cm'
      },
      options: ['3 cm', '6 cm', '9 cm', '13{,}5 cm'],
      answer: '9 cm',
      keywords: ['kerület', 'háromszög'],
      solution: '$K = 3a \\Rightarrow a = 27/3 = \\mathbf{9}$ cm.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Szabályos háromszög magassága',
      difficulty: 6,
      scenario: 'Egy szabályos háromszög alakú figyelmeztető tábla oldala **10 cm**-es minta alapján készül.',
      question: 'Milyen magas a háromszög (egy csúcsból a szemközti oldalra bocsátott merőleges)?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6.2,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.6],
              [6, 0.6],
              [3.5, 4.93]
            ],
            fill: '#fef08a',
            stroke: '#a16207'
          },
          {
            kind: 'line',
            from: [3.5, 4.93],
            to: [3.5, 0.6],
            color: '#b91c1c',
            dashed: true
          },
          {
            kind: 'rightAngle',
            at: [3.5, 0.6],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [1, 0.6],
            to: [6, 0.6],
            text: '10 cm',
            offset: -0.4
          },
          {
            kind: 'text',
            at: [3.85, 2.6],
            text: 'm',
            color: '#b91c1c',
            anchor: 'start'
          }
        ]
      },
      options: ['5 cm', '≈ 7,5 cm', '≈ 8,66 cm', '10 cm'],
      answer: '≈ 8,66 cm',
      keywords: ['Pitagorasz-tétel', 'szabályos háromszög', 'magasság'],
      solution: `A magasság a háromszöget két derékszögű háromszögre vágja: átfogó 10 cm, egyik befogó $10 : 2 = 5$ cm.

$m = \\sqrt{10^2 - 5^2} = \\sqrt{75} \\approx \\mathbf{8{,}66}$ cm.`
    }
  }
};
