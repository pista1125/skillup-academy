export default {
  id: 'A-A-36',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'A háromszög harmadik oldala',
      difficulty: 3,
      scenario: 'Egy háromszög alakú telek körül **20 m** hosszú kerítés fut. A telek egyik oldala **6 m**, a másik **8 m** hosszú.',
      question: 'Milyen hosszú a harmadik oldal?',
      options: ['4 m', '6 m', '8 m', '14 m'],
      answer: '6 m',
      keywords: ['kerület', 'háromszög', 'hiányzó adat'],
      solution: `A kerület a három oldal összege.

A két ismert oldal együtt: 6 + 8 = **14 m**.

A harmadik oldal: 20 − 14 = **6 m**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Háromszög — hiányzó oldal',
      difficulty: 4,
      scenario: 'Egy háromszög oldalai közül kettő ismert: **7 cm** és **9 cm**. A kerület **22 cm**.',
      question: 'Mekkora a harmadik oldal?',
      visual: {
        type: 'triangle',
        type2: 'general',
        base: 9,
        side: 7,
        unit: 'cm'
      },
      options: ['4 cm', '5 cm', '6 cm', '8 cm'],
      answer: '6 cm',
      keywords: ['kerület', 'háromszög'],
      solution: 'Harmadik oldal: $22 - 7 - 9 = \\mathbf{6}$ cm.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Létra a falnak támasztva',
      difficulty: 5,
      scenario: 'Egy **5 m** hosszú létrát a függőleges falnak támasztunk úgy, hogy az alja **1,4 m**-re van a faltól.',
      question: 'Milyen magasan ér a létra teteje a falhoz?',
      visual: {
        type: 'figure',
        width: 4,
        height: 6,
        shapes: [
          {
            kind: 'line',
            from: [3, 0.4],
            to: [3, 5.8],
            color: '#475569',
            width: 4
          },
          {
            kind: 'line',
            from: [0.2, 0.4],
            to: [3.8, 0.4],
            color: '#475569',
            width: 3
          },
          {
            kind: 'line',
            from: [1.6, 0.4],
            to: [3, 5.2],
            color: '#a16207',
            width: 3
          },
          {
            kind: 'rightAngle',
            at: [3, 0.4],
            d1: [-1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [1.6, 0.4],
            to: [3, 0.4],
            text: '1,4 m',
            offset: -0.4
          },
          {
            kind: 'dim',
            from: [1.6, 0.4],
            to: [3, 5.2],
            text: '5 m',
            offset: 0.5
          },
          {
            kind: 'text',
            at: [3.5, 2.8],
            text: '?',
            anchor: 'start'
          }
        ]
      },
      options: ['3,6 m', '4,8 m', '≈ 5,2 m', '6,4 m'],
      answer: '4,8 m',
      keywords: ['Pitagorasz-tétel', 'befogó'],
      solution: `A létra az átfogó (5 m), a faltól mért távolság az egyik befogó (1,4 m).

$m = \\sqrt{5^2 - 1{,}4^2} = \\sqrt{25 - 1{,}96} = \\sqrt{23{,}04} = \\mathbf{4{,}8}$ m.

*A ≈ 5,2 m a négyzetek **összeadásával** jönne ki — de a létra a leghosszabb oldal, a magasság csak kisebb lehet nála.*`
    }
  }
};
