export default {
  id: 'A-K-28',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '3.1',
      title: 'Melyikből lesz zárt kocka?',
      difficulty: 4,
      scenario: 'Marci négy alakzatot vágott ki kartonból. Mindegyikből megpróbál egy **zárt kockát** hajtogatni úgy, hogy a négyzetek ne fedjék egymást.',
      question: 'Melyik ábra hajtható össze zárt kockává?',
      visual: {
        type: 'cubeNets'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      keywords: ['kockaháló', 'test', 'hajtogatás'],
      solution: `Nézzük meg sorban a négy alakzatot!

- **A:** a 4 négyzetből álló sáv adja a kocka oldallapjait, a két kiálló négyzet pedig az alját és a tetejét → **ebből lesz zárt kocka**.
- **B:** a két kiálló négyzet ugyanazon az oldalon van, ezért hajtogatáskor egymásra fednének.
- **C:** egy 2 × 3-as téglalap, nem hajtható zárt kockává.
- **D:** mind a 6 négyzet egy sorban van, így az alja és a teteje nyitva maradna.

A helyes válasz: **A**.`
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '3.3',
      title: 'Kocka hálójának kiválasztása',
      difficulty: 6,
      scenario: 'Négy ábra közül csak az **egyik** hajtható össze zárt kockává.',
      question: 'Melyik a helyes kocka-háló?',
      visual: {
        type: 'cubeNets'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      keywords: ['háló', 'kocka'],
      solution: 'A **A** ábra T-alakú elrendezése a klasszikus kocka-háló. A többi vagy átfedne, vagy nem fedi le mind a 6 lapot.'
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '3.1',
      title: 'Dobókocka hálójának kitöltése',
      difficulty: 6,
      scenario: 'Egy szabályos dobókocka kiterített hálóján a szemközti lapokon lévő számok összege mindig **7**. A rajzon látható kereszt alakú hálón három lap értékét már beírtuk (1, 5 és 3).',
      question: 'Melyik szám kerül az **$X$**, és melyik az **$Y$** jelű lapra?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2.5, 4.5],
              [3.5, 4.5],
              [3.5, 5.5],
              [2.5, 5.5]
            ],
            fill: '#fef3c7',
            stroke: '#92400e',
            label: '1'
          },
          {
            kind: 'polygon',
            points: [
              [1.5, 3.5],
              [2.5, 3.5],
              [2.5, 4.5],
              [1.5, 4.5]
            ],
            fill: '#fef3c7',
            stroke: '#92400e',
            label: '5'
          },
          {
            kind: 'polygon',
            points: [
              [2.5, 3.5],
              [3.5, 3.5],
              [3.5, 4.5],
              [2.5, 4.5]
            ],
            fill: '#fde68a',
            stroke: '#92400e',
            label: '3'
          },
          {
            kind: 'polygon',
            points: [
              [3.5, 3.5],
              [4.5, 3.5],
              [4.5, 4.5],
              [3.5, 4.5]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [2.5, 2.5],
              [3.5, 2.5],
              [3.5, 3.5],
              [2.5, 3.5]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af',
            label: 'X'
          },
          {
            kind: 'polygon',
            points: [
              [2.5, 1.5],
              [3.5, 1.5],
              [3.5, 2.5],
              [2.5, 2.5]
            ],
            fill: '#dcfce7',
            stroke: '#166534',
            label: 'Y'
          }
        ]
      },
      options: ['X = 6, Y = 4', 'X = 4, Y = 6', 'X = 2, Y = 4', 'X = 6, Y = 2'],
      answer: 'X = 6, Y = 4',
      keywords: ['kockaháló', 'térbeli tájékozódás', 'szemközti lapok'],
      solution: `Tegyük a **3**-as lapot a kocka aljára, és hajtsuk fel a szomszédos lapokat:

- A **3** feletti **1**-es lesz a hátsó oldallap, a tőle lefelé lévő **$X$** pedig az elülső oldallap. Ezek szemközt vannak: $X = 7 - 1 = \\mathbf{6}$.
- Az **$Y$** lap az $X$-hez csatlakozik, és felhajtva a kocka **tetejére** kerül, vagyis a **3**-as lappal szemben lesz: $Y = 7 - 3 = \\mathbf{4}$.

(Ellenőrzés: a 3-astól jobbra lévő üres lap az 5-össel szemközti, így ott a 2 áll.)

*A leggyakoribb hiba felcserélni, hogy az alappal (3) szemben a szomszédos $X$ vagy a tőle kettővel arrébb lévő $Y$ kerül.*`
    }
  }
};
