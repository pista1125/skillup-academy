export default {
  id: 'A-T-37',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '1.6',
      title: 'Sziget északra a hajótól',
      difficulty: 2,
      scenario: 'A kincses térképen a piros **H** kör jelöli a hajót, a sárga foltok pedig a szigeteket.',
      question: 'Melyik sziget van pontosan **északra (É)** a hajótól?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 6,
        start: {
          x: 3,
          y: 2,
          label: 'H'
        },
        islands: [
          {
            x: 3,
            y: 5,
            label: 'A'
          },
          {
            x: 6,
            y: 2,
            label: 'B'
          },
          {
            x: 1,
            y: 2,
            label: 'C'
          },
          {
            x: 5,
            y: 4,
            label: 'D'
          }
        ]
      },
      options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
      answer: 'A sziget',
      keywords: ['égtájak', 'térkép', 'észak'],
      solution: `A térképen az **észak (É)** irány egyenesen **felfelé** mutat.

A hajóval (H) egy oszlopban, pontosan fölötte az **A sziget** található.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Kincseshelyek olvasása',
      difficulty: 2,
      scenario: 'A térképen a hajó (H) a **(2; 1)** pontban áll, három sziget látható.',
      question: 'Melyik sziget van a hajó **északi** (pontosan fölötte lévő oszlopban) irányában?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 6,
        start: {
          x: 2,
          y: 1,
          label: 'H'
        },
        islands: [
          {
            x: 2,
            y: 5,
            label: 'A'
          },
          {
            x: 5,
            y: 1,
            label: 'B'
          },
          {
            x: 6,
            y: 4,
            label: 'C'
          }
        ]
      },
      options: ['A', 'B', 'C', 'egyik sem'],
      answer: 'A',
      keywords: ['égtájak', 'térkép'],
      solution: 'Északra az $x$ változatlan, $y$ nő. $H(2;1)$-ről északra van **A(2;5)**.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Várostérkép keresőhálója',
      difficulty: 1,
      scenario: 'Egy városközpont térképét keresőhálóval osztották fel: az oszlopokat betűk (**A–E**), a sorokat számok (**1–4**) jelölik.',
      question: 'Melyik mezőben található a **Sportcsarnok**?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.8, 0.4],
              [5.8, 0.4],
              [5.8, 4.4],
              [0.8, 4.4]
            ],
            fill: '#f8fafc',
            stroke: '#64748b'
          },
          {
            kind: 'line',
            from: [1.8, 0.4],
            to: [1.8, 4.4],
            color: '#cbd5e1',
            width: 1
          },
          {
            kind: 'line',
            from: [2.8, 0.4],
            to: [2.8, 4.4],
            color: '#cbd5e1',
            width: 1
          },
          {
            kind: 'line',
            from: [3.8, 0.4],
            to: [3.8, 4.4],
            color: '#cbd5e1',
            width: 1
          },
          {
            kind: 'line',
            from: [4.8, 0.4],
            to: [4.8, 4.4],
            color: '#cbd5e1',
            width: 1
          },
          {
            kind: 'line',
            from: [0.8, 1.4],
            to: [5.8, 1.4],
            color: '#cbd5e1',
            width: 1
          },
          {
            kind: 'line',
            from: [0.8, 2.4],
            to: [5.8, 2.4],
            color: '#cbd5e1',
            width: 1
          },
          {
            kind: 'line',
            from: [0.8, 3.4],
            to: [5.8, 3.4],
            color: '#cbd5e1',
            width: 1
          },
          {
            kind: 'text',
            at: [1.3, 4.7],
            text: 'A',
            size: 13
          },
          {
            kind: 'text',
            at: [2.3, 4.7],
            text: 'B',
            size: 13
          },
          {
            kind: 'text',
            at: [3.3, 4.7],
            text: 'C',
            size: 13
          },
          {
            kind: 'text',
            at: [4.3, 4.7],
            text: 'D',
            size: 13
          },
          {
            kind: 'text',
            at: [5.3, 4.7],
            text: 'E',
            size: 13
          },
          {
            kind: 'text',
            at: [0.4, 3.9],
            text: '1',
            size: 13
          },
          {
            kind: 'text',
            at: [0.4, 2.9],
            text: '2',
            size: 13
          },
          {
            kind: 'text',
            at: [0.4, 1.9],
            text: '3',
            size: 13
          },
          {
            kind: 'text',
            at: [0.4, 0.9],
            text: '4',
            size: 13
          },
          {
            kind: 'point',
            at: [2.3, 3.8],
            color: '#2563eb'
          },
          {
            kind: 'text',
            at: [2.3, 3.55],
            text: 'Könyvtár',
            size: 10
          },
          {
            kind: 'point',
            at: [4.3, 2.8],
            color: '#dc2626'
          },
          {
            kind: 'text',
            at: [4.3, 2.55],
            text: 'Sportcsarnok',
            size: 10
          },
          {
            kind: 'point',
            at: [3.3, 1.8],
            color: '#16a34a'
          },
          {
            kind: 'text',
            at: [3.3, 1.55],
            text: 'Posta',
            size: 10
          },
          {
            kind: 'point',
            at: [1.3, 0.8],
            color: '#9333ea'
          },
          {
            kind: 'text',
            at: [1.3, 0.55],
            text: 'Múzeum',
            size: 10
          }
        ]
      },
      options: ['B2', 'C3', 'D2', 'D3'],
      answer: 'D2',
      keywords: ['térkép', 'keresőháló', 'helymeghatározás'],
      solution: `A **Sportcsarnok** piros pontja a **D** oszlopban és a **2.** sorban fekszik, tehát a **D2** mezőben található.

*(A C3 mezőben a Posta van, a B1-ben a Könyvtár, az A4-ben pedig a Múzeum.)*`
    }
  }
};
