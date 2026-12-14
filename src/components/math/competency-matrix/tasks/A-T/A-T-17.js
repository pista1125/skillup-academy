export default {
  id: 'A-T-17',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Jelzőszám leolvasása',
      difficulty: 2,
      scenario: 'A rácson az **első** jelzőszám a **jobbra**, a **második** a **felfelé** megtett lépések száma a bal alsó saroktól.',
      question: 'Mi a piros **P** pont két jelzőszáma?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'P',
            x: 5,
            y: 2
          }
        ]
      },
      options: ['(2; 5)', '(5; 2)', '(5; 3)', '(4; 2)'],
      answer: '(5; 2)',
      keywords: ['helymeghatározás', 'jelzőszám', 'rács'],
      solution: `A **P** ponthoz a bal alsó saroktól **5 lépést** megyünk jobbra, majd **2 lépést** felfelé.

A P pont jelzőszámai tehát: **(5; 2)**.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Koordináta leolvasása',
      difficulty: 2,
      scenario: 'Egy koordináta-rendszerben három pont van: $A$, $B$ és $C$.',
      question: 'Mik a **B pont** koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 2,
            y: 3
          },
          {
            label: 'B',
            x: -3,
            y: 1
          },
          {
            label: 'C',
            x: 4,
            y: -2
          }
        ]
      },
      options: ['(−3; 1)', '(1; −3)', '(3; 1)', '(−1; 3)'],
      answer: '(−3; 1)',
      keywords: ['koordináta', 'olvasás'],
      solution: `A B pont $x$ tengelyen a **−3**, az $y$ tengelyen **1** értéknél van.

**B = (−3; 1).**`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Koordináta leolvasása a IV. síknegyedben',
      difficulty: 1,
      scenario: 'A koordináta-rendszerben megjelöltük a $K$ pontot.',
      question: 'Mik a **$K$ pont** koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'K',
            x: 3,
            y: -4
          }
        ]
      },
      options: ['(3; −4)', '(−4; 3)', '(−3; 4)', '(3; 4)'],
      answer: '(3; −4)',
      keywords: ['koordináta-rendszer', 'leolvasás', 'negyedik síknegyed'],
      solution: `Az origóból **3 egységet jobbra** ($x = 3$) és **4 egységet lefelé** ($y = -4$) kell lépni a $K$ ponthoz.

A $K$ pont koordinátái: **$(3; -4)$**.

*A $(-4; 3)$ akkor jönne ki, ha felcserélnénk az $x$- és az $y$-koordinátát.*`
    }
  }
};
