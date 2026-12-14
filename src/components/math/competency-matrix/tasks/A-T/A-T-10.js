export default {
  id: 'A-T-10',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.2',
      title: 'Melyik a tükörtengely?',
      difficulty: 2,
      scenario: 'Mindegyik kék síkidomon húztunk egy piros szaggatott vonalat.',
      question: 'Melyik ábrán **tükörtengelye** a piros vonal a síkidomnak?',
      visual: {
        type: 'figure',
        width: 12,
        height: 4,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.4, 1],
              [2.4, 1],
              [2.4, 2.8],
              [0.4, 2.8]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'line',
            from: [1, 0.6],
            to: [1, 3.2],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'text',
            at: [1.4, 0.3],
            text: 'A',
            bold: true
          },
          {
            kind: 'polygon',
            points: [
              [3.4, 1],
              [5.4, 1],
              [5.4, 2.8],
              [3.4, 2.8]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'line',
            from: [4.4, 0.6],
            to: [4.4, 3.2],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'text',
            at: [4.4, 0.3],
            text: 'B',
            bold: true
          },
          {
            kind: 'polygon',
            points: [
              [6.4, 1],
              [8.4, 1],
              [6.4, 2.8]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'line',
            from: [7.4, 0.6],
            to: [7.4, 3.2],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'text',
            at: [7.4, 0.3],
            text: 'C',
            bold: true
          },
          {
            kind: 'polygon',
            points: [
              [9.4, 1],
              [11.4, 1],
              [11.4, 1.8],
              [10.2, 1.8],
              [10.2, 2.8],
              [9.4, 2.8]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'line',
            from: [10.4, 0.6],
            to: [10.4, 3.2],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'text',
            at: [10.4, 0.3],
            text: 'D',
            bold: true
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['szimmetriatengely', 'tükörtengely', 'szimmetria'],
      solution: `Akkor tükörtengely a piros vonal, ha mentén félbehajtva a két rész pontosan fedi egymást.

Ez csak a **B** ábrán igaz, ahol a vonal pontosan kettéfelezi a téglalapot.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Pillangó szimmetria',
      difficulty: 2,
      scenario: 'Egy pillangó **fele** látható a rajzon. A másik fél a **függőleges tengelyre** való tükrözéssel áll elő.',
      question: 'Melyik pont lesz az $(-4; 2)$ pont **tükörképe**?',
      visual: {
        type: 'symmetryHalf',
        axis: 'vertical',
        halfPoints: [
          {
            x: -4,
            y: 2
          },
          {
            x: -3,
            y: 4
          },
          {
            x: -2,
            y: 1
          }
        ]
      },
      options: ['(4; 2)', '(−4; −2)', '(4; −2)', '(−2; 4)'],
      answer: '(4; 2)',
      keywords: ['tengelyes tükrözés', 'szimmetria'],
      solution: `**Függőleges tengelyre tükrözéskor:**

- Az $x$ koordináta előjele megváltozik, az $y$ változatlan.
- $(-4; 2) \\to (\\mathbf{4;\\ 2})$.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Tükrözés az y tengelyre',
      difficulty: 2,
      scenario: 'A koordináta-rendszerben adott az $A(-4; 3)$ pont. Ezt a pontot tükrözzük az **$y$ tengelyre**.',
      question: 'Mik az $A\'$ tükörkép koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -4,
        yMax: 4,
        points: [
          {
            label: 'A',
            x: -4,
            y: 3
          }
        ],
        lines: [
          {
            x1: 0,
            y1: -4,
            x2: 0,
            y2: 4,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['(4; 3)', '(−4; −3)', '(4; −3)', '(3; −4)'],
      answer: '(4; 3)',
      keywords: ['tengelyes tükrözés', 'y tengely', 'koordináta-rendszer'],
      solution: `Az $y$ tengelyre való tükrözéskor a pont a tengely túloldalára, ugyanolyan magasságba kerül: az **$x$-koordináta előjelet vált**, az **$y$-koordináta változatlan**.

$A(-4; 3) \\to A' = \\mathbf{(4; 3)}$.

*A $(-4; -3)$ az $x$ tengelyre, a $(4; -3)$ pedig az origóra vonatkozó tükörkép.*`
    }
  }
};
