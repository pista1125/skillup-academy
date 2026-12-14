export default {
  id: 'A-K-19',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.6',
      title: 'Festett kocka — pontosan 2 piros lap',
      difficulty: 7,
      scenario: 'Egy 3 × 3 × 3-as nagy kockát kívülről minden oldalán befestünk, majd szétszedjük 27 kis kockára.',
      question: 'Hány kis kockának lett **pontosan 2 lapja** befestve?',
      visual: {
        type: 'bigCube',
        n: 3
      },
      options: ['6', '8', '12', '18'],
      answer: '12',
      keywords: ['kocka', 'élek', 'térlátás'],
      solution: `Pontosan 2 festett lapja azoknak a kis kockáknak lesz, amelyek a nagy kocka **élein**, a két sarokkocka **között** helyezkednek el.

- Egy kockának összesen **12 éle** van (4 alul, 4 felül, 4 oldalt).
- Minden élen pontosan **1** ilyen középső kis kocka van.

Összesen: 12 · 1 = **12 kis kocka**.

*Ellenőrzés a 27 kockára: 8 (3 lapos) + 12 (2 lapos) + 6 (1 lapos) + 1 (0 lapos) = 27.*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett kocka 4×4×4 — 2 oldal',
      difficulty: 7,
      scenario: 'Egy **4 × 4 × 4**-es kockát befestünk, majd szétszedjük.',
      question: 'Hány kis kockának lesz **pontosan 2 oldala** festett?',
      visual: {
        type: 'bigCube',
        n: 4,
        highlight: 'edge'
      },
      options: ['8', '12', '24', '36'],
      answer: '24',
      keywords: ['festett kocka', 'kombinatorika'],
      solution: '$n = 4$, egy élen $(n-2) = 2$ kis kocka van 2 festett lappal. 12 él × 2 = **24**.'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.6',
      title: 'Festett 6 × 5 × 4-es téglatest',
      difficulty: 7,
      scenario: 'Egy **6 × 5 × 4**-es téglatestet 120 darab 1 cm élű kis kockából raknak össze. A téglatestet kívülről minden lapján kékre festik, majd szétszedik a kis kockákra.',
      question: 'Hány olyan kis kocka lesz, amelynek **pontosan 1 lapja** kék?',
      visual: {
        type: 'box3d',
        box: {
          l: 6,
          w: 5,
          h: 4
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['24', '36', '52', '96'],
      answer: '52',
      keywords: ['festett téglatest', 'térlátás', 'összeszámlálás'],
      solution: `Az 1 lapon festett kis kockák a téglatest 6 lapjának **belsejében** helyezkednek el (az éleket minden irányból 1–1 sorral levágjuk):

- Két $6 \\times 5$-ös lapon: $2 \\cdot (6 - 2)(5 - 2) = 2 \\cdot 4 \\cdot 3 = 24$ db,
- Két $6 \\times 4$-es lapon: $2 \\cdot (6 - 2)(4 - 2) = 2 \\cdot 4 \\cdot 2 = 16$ db,
- Két $5 \\times 4$-es lapon: $2 \\cdot (5 - 2)(4 - 2) = 2 \\cdot 3 \\cdot 2 = 12$ db.

**Összesen:** $24 + 16 + 12 = \\mathbf{52}$ db.

*Ellenőrzés: 0 festett $4 \\cdot 3 \\cdot 2 = 24$, 2 festett $4 \\cdot (4 + 3 + 2) = 36$, 3 festett $8$; $24 + 52 + 36 + 8 = 120$. A 24, 36 és 96 a belső, élkocka, illetve összes külső kocka száma.*`
    }
  }
};
