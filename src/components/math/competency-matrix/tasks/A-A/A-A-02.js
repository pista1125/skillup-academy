export default {
  id: 'A-A-02',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '2.1',
      title: 'Jelzőszámok a térképen',
      difficulty: 3,
      scenario: 'A rácsos térképen egy pont helyét két jelzőszámmal adjuk meg. Az **első** jelzőszám azt mondja meg, hányat lépünk **jobbra**, a **második**, hogy hányat **felfelé** a bal alsó saroktól. Például az (1; 4) pont: 1 jobbra, 4 felfelé.',
      question: 'Melyik pont helye **(3; 2)**?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 2,
            y: 3
          },
          {
            label: 'B',
            x: 3,
            y: 2
          },
          {
            label: 'C',
            x: 3,
            y: 4
          },
          {
            label: 'D',
            x: 4,
            y: 3
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['helymeghatározás', 'jelzőszám', 'rács'],
      solution: `Az első jelzőszám 3: **3 lépés jobbra**. A második jelzőszám 2: **2 lépés felfelé**.

Ott a **B** pont van.

*Az A pont a (2; 3) — ott a két szám helyet cserélt.*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Koordináták',
      difficulty: 4,
      scenario: 'A koordináta-rendszerben négy pont található.',
      question: 'Melyik pont van a **(3; −2)** koordinátán?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'P',
            x: -3,
            y: 2
          },
          {
            label: 'Q',
            x: 3,
            y: 2
          },
          {
            label: 'R',
            x: 3,
            y: -2
          },
          {
            label: 'S',
            x: -3,
            y: -2
          }
        ]
      },
      options: ['P', 'Q', 'R', 'S'],
      answer: 'R',
      keywords: ['koordináta-rendszer', 'helymeghatározás'],
      solution: `**A (3; −2) pont:**

- $x = 3$ → jobbra 3-at
- $y = -2$ → lefelé 2-t

Ez az **R** pont.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'A paralelogramma negyedik csúcsa',
      difficulty: 5,
      scenario: 'Az $ABCD$ paralelogramma három csúcsa: $A(-3; -1)$, $B(2; -1)$, $C(4; 3)$. A csúcsok betűzése körbe halad.',
      question: 'Mik a $D$ csúcs koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 6,
        yMin: -3,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: -3,
            y: -1
          },
          {
            label: 'B',
            x: 2,
            y: -1
          },
          {
            label: 'C',
            x: 4,
            y: 3
          }
        ],
        lines: [
          {
            x1: -3,
            y1: -1,
            x2: 2,
            y2: -1
          },
          {
            x1: 2,
            y1: -1,
            x2: 4,
            y2: 3
          }
        ]
      },
      options: ['(−1; 3)', '(1; 3)', '(−5; 3)', '(9; 3)'],
      answer: '(−1; 3)',
      keywords: ['koordináta-rendszer', 'paralelogramma', 'eltolás'],
      solution: `A paralelogrammában $\\overrightarrow{AD} = \\overrightarrow{BC}$.

$B \\to C$: $x$-ben $+2$, $y$-ban $+4$.

Ugyanígy $A$-ból: $D = (-3 + 2;\\ -1 + 4) = \\mathbf{(-1; 3)}$.

*A (9; 3) a B + C − A pont: az is paralelogrammát ad, de ott a csúcsok sorrendje A, B, D, C lenne.*`
    }
  }
};
