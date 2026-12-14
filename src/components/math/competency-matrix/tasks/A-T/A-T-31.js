export default {
  id: 'A-T-31',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Félbehajtott papír tükörképe',
      difficulty: 3,
      scenario: 'Bogi félbehajtott egy lapot a piros szaggatott tükörtengely mentén, és az **L** pontban átszúrta. Kihajtás után a jobb oldalon is megjelenik a lyuk tükörképe.',
      question: 'Melyik pontban lesz a lyuk tükörképe?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [4, 1],
              [1, 1],
              [1, 4],
              [4, 4]
            ],
            fill: '#e0f2fe',
            stroke: '#0284c7'
          },
          {
            kind: 'line',
            from: [4, 0],
            to: [4, 5],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'point',
            at: [2, 3],
            label: 'L',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [5, 3],
            label: 'A',
            color: '#475569'
          },
          {
            kind: 'point',
            at: [6, 3],
            label: 'B',
            color: '#475569'
          },
          {
            kind: 'point',
            at: [6, 2],
            label: 'C',
            color: '#475569'
          },
          {
            kind: 'point',
            at: [7, 3],
            label: 'D',
            color: '#475569'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['tükrözés', 'szimmetria', 'hajtogatás'],
      solution: `Az **L** pont a piros tükörtengelytől balra **2 rácsközre** van.

A tükörképe ugyanabban a magasságban, a tengelytől jobbra is **2 rácsközre** lesz: ez a **B** pont.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Origami kihajtogatás',
      difficulty: 2,
      scenario: 'Egy négyzet alakú papírt függőlegesen félbehajtunk, majd a **bal fél** három pontjába lyukat lyukasztunk: $(1;1)$, $(2;3)$ és $(1;4)$.',
      question: 'Kihajtogatás után melyik pontban lesz biztosan lyuk a **jobb oldalon** is?',
      visual: {
        type: 'symmetryHalf',
        axis: 'y',
        halfPoints: [
          {
            x: 1,
            y: 1
          },
          {
            x: 2,
            y: 3
          },
          {
            x: 1,
            y: 4
          }
        ]
      },
      options: ['(3; 1)', '(4; 3)', '(5; 1)', '(4; 4)'],
      answer: '(4; 3)',
      keywords: ['tükrözés', 'tengely', 'szimmetria'],
      solution: `A papírt a $y$-tengelyre tükröző **függőleges tengely** mentén hajtjuk be. A tengely az $x=3$-nál van (a négyzet közepén).

Tükrözés: $(x;y) \\to (6-x;\\, y)$.

- $(1;1) \\to (5;1)$
- $(2;3) \\to \\mathbf{(4;3)}$
- $(1;4) \\to (5;4)$

A felsorolt négy válaszból a **(4; 3)** az egyetlen valódi tükörkép.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Tükrözés az y tengelyre',
      difficulty: 2,
      scenario: 'Az $A(3; -2)$ pontot tükrözzük az **$y$ tengelyre** (a piros szaggatott egyenesre).',
      question: 'Mik az $A\'$ tükörkép koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 4,
        yMin: -4,
        yMax: 3,
        points: [
          {
            label: 'A',
            x: 3,
            y: -2
          }
        ],
        lines: [
          {
            x1: 0,
            y1: -4,
            x2: 0,
            y2: 3,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['(−3; −2)', '(3; 2)', '(−3; 2)', '(−2; 3)'],
      answer: '(−3; −2)',
      keywords: ['tengelyes tükrözés', 'koordináta-rendszer'],
      solution: `Az $y$ tengelyre való tükrözéskor a pont magassága ($y$ koordinátája) változatlan marad, az $x$ koordinátája pedig az ellentettjére vált:

$(x;\\ y) \\to (-x;\\ y)$.

Ezért $A(3;\\ -2) \\to A'\\mathbf{(-3;\\ -2)}$.

*A (3; 2) az $x$ tengelyre vett tükörkép, a (−3; 2) pedig az origóra vett középpontos tükörkép.*`
    }
  }
};
