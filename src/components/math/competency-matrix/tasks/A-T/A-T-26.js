export default {
  id: 'A-T-26',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'L alakú játszótér kerülete',
      difficulty: 3,
      scenario: 'A négyzethálón egy L alakú kis játszótér alaprajza látható. Minden oldal hossza leolvasható az ábráról.',
      question: 'Mekkora a játszótér **kerülete**?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [7, 3],
              [4, 3],
              [4, 5],
              [1, 5]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'dim',
            from: [7, 1],
            to: [1, 1],
            text: '6 m',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [7, 3],
            to: [7, 1],
            text: '2 m',
            offset: 0.55
          },
          {
            kind: 'dim',
            from: [4, 3],
            to: [7, 3],
            text: '3 m',
            offset: 0.4
          },
          {
            kind: 'dim',
            from: [4, 5],
            to: [4, 3],
            text: '2 m',
            offset: 0.55
          },
          {
            kind: 'dim',
            from: [1, 5],
            to: [4, 5],
            text: '3 m',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [1, 5],
            text: '4 m',
            offset: 0.55
          }
        ]
      },
      options: ['16 m', '18 m', '20 m', '22 m'],
      answer: '20 m',
      keywords: ['kerület', 'L-alak', 'összeadás'],
      solution: `Adjuk össze a játszótér mind a 6 oldalának a hosszát!

6 + 2 + 3 + 2 + 3 + 4 = **20 m**.

A játszótér kerülete **20 m**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.2',
      title: 'L-alak kerülete — parkoló',
      difficulty: 3,
      scenario: 'Egy parkoló L-alakú. Külső téglalap **7 m × 5 m**, a levágott sarok **3 m × 2 m**.',
      question: 'Mekkora a parkoló **kerülete**?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 7,
          h: 5
        },
        cut: {
          w: 3,
          h: 2
        },
        unit: 'm'
      },
      options: ['17 m', '19 m', '22 m', '24 m'],
      answer: '24 m',
      keywords: ['kerület', 'L-alak'],
      solution: `Az L-alak **kerülete ugyanannyi, mint a befoglaló téglalapé**, mert a belső sarkot kivéve az oldalhosszak összege változatlan.

$K = 2 \\cdot (7 + 5) = 2 \\cdot 12 = \\mathbf{24}$ m.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'L alakú terasz kerülete',
      difficulty: 3,
      scenario: 'Egy kertes házhoz L alakú teraszt építenek, amelynek méreteit az ábra mutatja. A terasz teljes külső szélét szegélykővel akarják körberakni.',
      question: 'Hány méter szegélykőre van szükség a terasz körbekerítéséhez?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 14,
          h: 9
        },
        cut: {
          w: 6,
          h: 4
        },
        unit: 'm'
      },
      options: ['36 m', '42 m', '46 m', '56 m'],
      answer: '46 m',
      keywords: ['kerület', 'L alak', 'összetett síkidom'],
      solution: `A hiányzó sarok két befelé ugró oldala eltolható a külső téglalap oldalaira, ezért az L alak kerülete megegyezik a befoglaló téglalap kerületével:

$K = 2 \\cdot (14 + 9) = 2 \\cdot 23 = \\mathbf{46}$ m.

*Ellenőrzés oldalanként:* $14 + 9 + 8 + 4 + 6 + 5 = 46$ m.

*A 42 m akkor jönne ki, ha az egyik rövidebb oldalt (4 m) kifelejtenénk az összegből.*`
    }
  }
};
