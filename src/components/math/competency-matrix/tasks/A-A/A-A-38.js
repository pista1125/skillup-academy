export default {
  id: 'A-A-38',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'Plusz jel a terítőn',
      difficulty: 5,
      scenario: 'Egy négyzet alakú terítő közepére plusz jel alakú mintát hímeztek (a zöld négyzetek).',
      question: 'Hány szimmetriatengelye van a mintának?',
      visual: {
        type: 'grid',
        w: 5,
        h: 5,
        shadedCells: [
          [2, 0],
          [2, 1],
          [2, 2],
          [2, 3],
          [2, 4],
          [0, 2],
          [1, 2],
          [3, 2],
          [4, 2]
        ]
      },
      options: ['1', '2', '4', '8'],
      answer: '4',
      keywords: ['szimmetriatengely', 'minta'],
      solution: `A plusz jel félbehajtható:

- függőlegesen középen,
- vízszintesen középen,
- és mindkét **átló** mentén is: az egyik szár pontosan a másikra kerül.

Összesen **4** szimmetriatengelye van.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Asztalterítő mintája — szimmetria',
      difficulty: 4,
      scenario: 'Egy négyzet alakú asztalterítő mintája úgy készül, hogy egy kisebb négyzetet **45°-kal elforgatva** ráhelyeznek. A végső minta egy négyzet benne egy „gyémánt"-tal.',
      question: 'Hány szimmetriatengelye van a teljes mintázatnak?',
      visual: {
        type: 'grid',
        w: 6,
        h: 6,
        shadedCells: [
          [3, 1],
          [2, 2],
          [4, 2],
          [1, 3],
          [5, 3],
          [2, 4],
          [4, 4],
          [3, 5]
        ]
      },
      options: ['2', '4', '6', '8'],
      answer: '4',
      keywords: ['szimmetria', 'négyzet', 'tengelyek'],
      solution: `A négyzetnek **4 szimmetriatengelye** van: 2 középvonal (vízszintes, függőleges) és 2 átló.

A 45°-kal elforgatott belső négyzetnek szintén 4 szimmetriatengelye van, de ezek **egybeesnek** az eredeti négyzet tengelyeivel (ami az egyikre tükör, az a másikra átló).

A közös szimmetriák: **4 tengely**.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'A nyolcszög tengelyei',
      difficulty: 3,
      scenario: 'Egy szabályos nyolcszög alakú díszburkolat-elemet tervezünk.',
      question: 'Hány szimmetriatengelye van a szabályos nyolcszögnek?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2.09, 0.8],
              [3.91, 0.8],
              [5.2, 2.09],
              [5.2, 3.91],
              [3.91, 5.2],
              [2.09, 5.2],
              [0.8, 3.91],
              [0.8, 2.09]
            ],
            fill: '#ddd6fe',
            stroke: '#5b21b6'
          }
        ]
      },
      options: ['4', '6', '8', '16'],
      answer: '8',
      keywords: ['szimmetriatengely', 'szabályos sokszög'],
      solution: `A szabályos $n$-szögnek $n$ szimmetriatengelye van:

- 4 tengely megy át szemközti **csúcsokon**,
- 4 tengely szemközti **oldalak felezőpontjain**.

Összesen **8**.`
    }
  }
};
