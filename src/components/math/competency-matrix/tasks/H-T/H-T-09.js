export default {
  id: 'H-T-09',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.2',
      thinkingSub: '1.6',
      title: 'Kincs a rácsos térképen',
      difficulty: 2,
      scenario: 'A térképen a pont helyét két számmal adjuk meg: az első mutatja, hányat lépünk **jobbra**, a második, hogy hányat **felfelé** a (0; 0) saroktól.',
      question: 'Melyik számpár mutatja a **Kincs** helyét?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'Kincs',
            x: 4,
            y: 3,
            color: '#ef4444'
          }
        ]
      },
      options: ['(3; 4)', '(4; 3)', '(4; 2)', '(5; 3)'],
      answer: '(4; 3)',
      keywords: ['rács', 'számpár', 'leolvasás'],
      solution: `A (0; 0) sarokból indulva **4-et** lépünk jobbra, majd **3-at** felfelé.

Így a Kincs helye: **(4; 3)**.`
    },
    6: {
      contentSub: '2.1.2',
      thinkingSub: '1.6',
      title: 'Pont a koordináta-rendszerben',
      difficulty: 2,
      scenario: 'A koordináta-rendszerben megjelölt pont egy kincs helyét jelöli.',
      question: 'Mi a **P** pont koordinátája?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 6,
        points: [
          {
            x: 5,
            y: 3,
            label: 'P',
            color: '#ef4444'
          }
        ]
      },
      options: ['(3; 5)', '(5; 3)', '(3; 3)', '(5; 5)'],
      answer: '(5; 3)',
      keywords: ['koordináta-rendszer', 'pont leolvasása'],
      solution: `**Leolvasás:**

Az $x$ tengelyen: **5**, az $y$ tengelyen: **3**.

**A helyes válasz: (5; 3).**`
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Lineáris függvény értéke',
      difficulty: 1,
      scenario: 'A koordináta-rendszerben egy lineáris függvény grafikonját látod, rajta két megjelölt ponttal: $A(0; 1)$ és $B(2; 5)$.',
      question: 'Mennyi a függvény értéke ($y$) az $x = -1$ helyen?',
      visual: {
        type: 'coordinateGrid',
        xMin: -3,
        xMax: 4,
        yMin: -3,
        yMax: 5,
        lines: [
          {
            x1: -2,
            y1: -3,
            x2: 2,
            y2: 5,
            color: '#2563eb'
          }
        ],
        points: [
          {
            label: 'A',
            x: 0,
            y: 1,
            color: '#ef4444'
          },
          {
            label: 'B',
            x: 2,
            y: 5,
            color: '#ef4444'
          }
        ]
      },
      options: ['−2', '−1', '0', '1'],
      answer: '−1',
      keywords: ['lineáris függvény', 'grafikon', 'leolvasás'],
      solution: `Keressük meg az $x$-tengelyen a $-1$-et, majd haladjunk függőlegesen az egyenesig: a metszéspont $y$-koordinátája **−1**.

Képlettel is ellenőrizhető: az egyenes egyenlete $y = 2x + 1$, így $x = -1$-re:
$$y = 2 \\cdot (-1) + 1 = \\mathbf{-1}$$

*Az 1 az $x = 0$ helyhez tartozó függvényérték (az $y$-tengelymetszet).*`
    }
  }
};
