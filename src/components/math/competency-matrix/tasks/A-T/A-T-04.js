export default {
  id: 'A-T-04',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Kocka hálója',
      difficulty: 4,
      scenario: 'Lili kartonpapírból szeretne egy dobókockát összehajtogatni. Négy kivágott mintát rajzolt le.',
      question: 'Melyik mintából hajtogatható össze **kocka** átfedés nélkül?',
      visual: {
        type: 'cubeNets'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      keywords: ['kocka', 'testháló', 'hajtogatás'],
      solution: `Egy kockának 6 négyzet alakú lapja van, amelyek hajtogatáskor nem fedhetik egymást.

- A **C** egyetlen téglalap, a **D** hat négyzet egy sorban (nem ad alapot és tetőt), a **B**-nél pedig két lap egymásra hajlik.
- Az **A** (kereszt alakú háló) pontosan összeáll egy kockává.`
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Kocka hálója',
      difficulty: 3,
      scenario: 'Az alábbi négy ábrát látod.',
      question: 'Melyikből **NEM** lehet kockát hajtogatni?',
      visual: {
        type: 'cubeNets',
        nets: ['cross', 'T', 'O', 'row6']
      },
      options: ['A (kereszt)', 'B (T-alak)', 'C (2×3 téglalap)', 'D (6 egyenes sorban)'],
      answer: 'C (2×3 téglalap)',
      keywords: ['test ábrázolása', 'háló'],
      solution: `A kocka hálójának 6 darab négyzetből kell állnia, **nem egyetlen nagy téglalapból**.

- A (kereszt), B (T-alak), D (6 egymás után) — **mindegyik** kockához hajtható.
- C egy 2×3-as téglalap **egyben** — ez nem 6 szétválasztható négyzet, ezért nem hajtható kockává.

**A helyes válasz: C.**`
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Szemközti lapok a kockahálón',
      difficulty: 3,
      scenario: 'Az ábrán egy számozott kocka kiterített hálója látható. A hálóból összehajtogatjuk a kockát.',
      question: 'Melyik szám kerül az **1-essel szemközti** lapra?',
      visual: {
        type: 'figure',
        width: 5,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 3.5],
              [3, 3.5],
              [3, 4.5],
              [2, 4.5]
            ],
            fill: '#fef3c7',
            stroke: '#854d0e',
            label: '1'
          },
          {
            kind: 'polygon',
            points: [
              [1, 2.5],
              [2, 2.5],
              [2, 3.5],
              [1, 3.5]
            ],
            fill: '#fef3c7',
            stroke: '#854d0e',
            label: '2'
          },
          {
            kind: 'polygon',
            points: [
              [2, 2.5],
              [3, 2.5],
              [3, 3.5],
              [2, 3.5]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af',
            label: '3'
          },
          {
            kind: 'polygon',
            points: [
              [3, 2.5],
              [4, 2.5],
              [4, 3.5],
              [3, 3.5]
            ],
            fill: '#fef3c7',
            stroke: '#854d0e',
            label: '4'
          },
          {
            kind: 'polygon',
            points: [
              [2, 1.5],
              [3, 1.5],
              [3, 2.5],
              [2, 2.5]
            ],
            fill: '#fef3c7',
            stroke: '#854d0e',
            label: '5'
          },
          {
            kind: 'polygon',
            points: [
              [2, 0.5],
              [3, 0.5],
              [3, 1.5],
              [2, 1.5]
            ],
            fill: '#fef3c7',
            stroke: '#854d0e',
            label: '6'
          }
        ]
      },
      options: ['3', '4', '5', '6'],
      answer: '5',
      keywords: ['kocka hálója', 'szemközti lapok', 'térlátás'],
      solution: `Tegyük le a **3-as** lapot alulra! Ha felhajtjuk a szomszédos lapokat:
- az **1-es** lesz a hátsó oldallap,
- az **5-ös** lesz az elülső oldallap,
- a **2-es** a bal, a **4-es** a jobb oldallap,
- a **6-os** pedig felülre, a 3-assal szembe hajlik be.

Így az **1-essel szemben az 5-ös** lap áll.

*Egy egyenes sorban minden második lap kerül szembe egymással (1–5 és 3–6).*`
    }
  }
};
