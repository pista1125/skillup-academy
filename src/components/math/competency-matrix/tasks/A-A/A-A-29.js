export default {
  id: 'A-A-29',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Pötty a tükör túloldalán',
      difficulty: 4,
      scenario: 'A rácson a piros szaggatott egyenes egy tükör. Az **A** pontot erre a tükörre tükrözzük. Egy pont helyét (első jelzőszám; második jelzőszám) alakban adjuk meg.',
      question: 'Hol lesz az A pont tükörképe?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 1,
            y: 3
          }
        ],
        lines: [
          {
            x1: 4,
            y1: 0,
            x2: 4,
            y2: 5,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['(5; 3)', '(6; 3)', '(7; 3)', '(1; 5)'],
      answer: '(7; 3)',
      keywords: ['tengelyes tükrözés', 'rács', 'helymeghatározás'],
      solution: `Az A pont a tükörtől **3** rácsnyira van balra (a tükör a 4-nél, az A az 1-nél).

A tükörkép ugyanolyan messze, de a **másik oldalon** van: 4 + 3 = 7. A magasság nem változik.

A tükörkép: **(7; 3)**.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Tükrözés az $x$-tengelyre',
      difficulty: 3,
      scenario: 'Egy pont az $(3; -5)$. Tükrözzük az $x$-tengelyre.',
      question: 'Mik a képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -6,
        yMax: 6,
        points: [
          {
            label: 'P',
            x: 3,
            y: -5
          }
        ]
      },
      options: ['(−3; −5)', '(3; 5)', '(−3; 5)', '(5; 3)'],
      answer: '(3; 5)',
      keywords: ['tengelyes tükrözés'],
      solution: '$x$-tengelyre: $y \\to -y$. $(3;-5) \\to (\\mathbf{3;5})$.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Tükrözés egy vízszintes egyenesre',
      difficulty: 5,
      scenario: 'A $P(3; 5)$ pontot az $y = 2$ egyenletű (vízszintes) egyenesre tükrözzük.',
      question: 'Mik a $P\'$ képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 6,
        yMin: -2,
        yMax: 6,
        points: [
          {
            label: 'P',
            x: 3,
            y: 5
          }
        ],
        lines: [
          {
            x1: -1,
            y1: 2,
            x2: 6,
            y2: 2,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['(3; −5)', '(3; −1)', '(3; −3)', '(1; 5)'],
      answer: '(3; −1)',
      keywords: ['tengelyes tükrözés', 'koordináták'],
      solution: `A $P$ pont $5 - 2 = 3$ egységgel van a tengely fölött. A képe ugyanennyivel lesz **alatta**:
$y' = 2 - 3 = -1$. Az $x$ nem változik.

$P' = \\mathbf{(3; -1)}$.

*A (3; −5) az $x$ tengelyre vett tükörkép lenne.*`
    }
  }
};
