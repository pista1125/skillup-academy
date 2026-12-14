export default {
  id: 'A-T-22',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.6',
      title: 'Színezett alakzat területe',
      difficulty: 2,
      scenario: 'Kata zöldre színezett néhány kis négyzetet a négyzethálón. Minden kis négyzet területe **1 cm²**.',
      question: 'Mekkora a zöldre színezett alakzat **területe**?',
      visual: {
        type: 'grid',
        w: 6,
        h: 4,
        shadedCells: [
          [2, 0],
          [1, 1],
          [2, 1],
          [3, 1],
          [4, 1],
          [2, 2],
          [3, 2]
        ]
      },
      options: ['6 cm²', '7 cm²', '8 cm²', '10 cm²'],
      answer: '7 cm²',
      keywords: ['terület', 'négyzetháló', 'számlálás'],
      solution: `Számoljuk meg a zöldre színezett kis négyzeteket soronként:
- felső sor: 1 db
- középső sor: 4 db
- alsó sor: 2 db

Összesen 1 + 4 + 2 = **7 kis négyzet**, vagyis a terület **7 cm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.2',
      title: 'Tetris-mintázat területe',
      difficulty: 2,
      scenario: 'Egy Tetris-játékban a rácson ez a mintázat áll. Minden kis négyzet területe **1 egység**.',
      question: 'Hány egység területű a besatírozott alakzat?',
      visual: {
        type: 'grid',
        w: 6,
        h: 5,
        shadedCells: [
          [1, 1],
          [2, 1],
          [3, 1],
          [4, 1],
          [2, 2],
          [3, 2],
          [2, 3]
        ]
      },
      options: ['5', '6', '7', '8'],
      answer: '7',
      keywords: ['terület', 'rács', 'számolás'],
      solution: `A mintázatban a besatírozott mezőket összeszámolva:

- Alsó sor: **4** mező
- Középső sor: **2** mező
- Felső sor: **1** mező

Összesen: $4 + 2 + 1 = \\mathbf{7}$ egység.`
    },
    8: {
      contentSub: '3.3.2',
      thinkingSub: '1.1',
      title: 'Biztonsági kamera holttere',
      difficulty: 3,
      scenario: 'Egy udvar felülnézeti rajzán a $K$ pontban biztonsági kamera működik. Az udvar közepén egy magas, átlátszatlan téglafal (szürke téglalap) áll.',
      question: 'A négy jelölt pont közül melyik van a kamera **holtterében** (melyiket nem látja a kamera)?',
      visual: {
        type: 'figure',
        width: 10,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [4, 2],
              [6, 2],
              [6, 3.5],
              [4, 3.5]
            ],
            fill: '#94a3b8',
            stroke: '#334155',
            label: 'Fal'
          },
          {
            kind: 'point',
            at: [1, 1],
            label: 'K',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [2, 5],
            label: 'A',
            color: '#dc2626'
          },
          {
            kind: 'point',
            at: [8, 1],
            label: 'B',
            color: '#dc2626'
          },
          {
            kind: 'point',
            at: [8, 4],
            label: 'C',
            color: '#dc2626'
          },
          {
            kind: 'point',
            at: [5, 5],
            label: 'D',
            color: '#dc2626'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['látószög', 'holttér', 'egyenes látóvonal'],
      solution: `A kamera azt a pontot látja, amelyhez a $K$ pontból húzott egyenes látóvonal nem ütközik bele a falba.

Ha a $K$ pontot egyenes szakasszal összekötjük a pontokkal:
- az $A$, $B$ és $D$ pontokhoz vezető egyenes elkerüli a falat,
- a **$C$ ponthoz** vezető szakasz áthalad a szürke falon.

Tehát a **C** pont van a kamera holtterében.`
    }
  }
};
