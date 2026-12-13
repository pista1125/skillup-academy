export default {
  id: 'A-A-37',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'Fejjel lefelé fordított kártyák',
      difficulty: 4,
      scenario: 'Betűkártyákat az asztalon **fél fordulattal** elforgatunk (fejjel lefelé fordítjuk, de nem fordítjuk meg a kártyát).',
      question: 'Melyik betű **néz ki másképp** a fél fordulat után?',
      visual: {
        type: 'figure',
        width: 8,
        height: 2.4,
        shapes: [
          {
            kind: 'text',
            at: [1, 1],
            text: 'N',
            size: 44
          },
          {
            kind: 'text',
            at: [3, 1],
            text: 'S',
            size: 44
          },
          {
            kind: 'text',
            at: [5, 1],
            text: 'Z',
            size: 44
          },
          {
            kind: 'text',
            at: [7, 1],
            text: 'E',
            size: 44
          }
        ]
      },
      options: ['N', 'S', 'Z', 'E'],
      answer: 'E',
      keywords: ['forgatás', 'középpontos szimmetria', 'betűk'],
      solution: `Fél fordulat után az N, az S és a Z ugyanúgy néz ki — ezek a betűk középpontosan szimmetrikusak.

Az **E** fél fordulat után „háttal” áll: a vízszintes szárai balra mutatnak, így másképp néz ki.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Középpontos tükrözés',
      difficulty: 4,
      scenario: 'Az $O(0;0)$ pontra tükrözzük a **P(3; −2)** pontot.',
      question: 'Mik a képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'P',
            x: 3,
            y: -2
          },
          {
            label: 'O',
            x: 0,
            y: 0
          }
        ]
      },
      options: ['(3; 2)', '(−3; −2)', '(−3; 2)', '(2; −3)'],
      answer: '(−3; 2)',
      keywords: ['középpontos tükrözés'],
      solution: `Origóra tükrözés: $(x;y) \\to (-x;-y)$.

$(3;-2) \\to (\\mathbf{-3;2})$.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Középpontos tükrözés egy pontra',
      difficulty: 5,
      scenario: 'Az $A(-1; 2)$ pontot a $K(2; 0)$ pontra tükrözzük (középpontos tükrözés).',
      question: 'Mik az $A\'$ képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -2,
        xMax: 6,
        yMin: -3,
        yMax: 3,
        points: [
          {
            label: 'A',
            x: -1,
            y: 2
          },
          {
            label: 'K',
            x: 2,
            y: 0,
            color: '#0f172a'
          }
        ],
        lines: [
          {
            x1: -1,
            y1: 2,
            x2: 2,
            y2: 0,
            dashed: true
          }
        ]
      },
      options: ['(1; −2)', '(3; 2)', '(5; −2)', '(−4; 4)'],
      answer: '(5; −2)',
      keywords: ['középpontos tükrözés', 'koordináták'],
      solution: `A $K$ az $AA'$ szakasz felezőpontja. $A$-ból $K$-ba: $x$-ben $+3$, $y$-ban $-2$.

Ugyanennyit lépünk tovább $K$-ból: $A' = (2 + 3;\\ 0 - 2) = \\mathbf{(5; -2)}$.

*Az (1; −2) az origóra vett tükörkép lenne.*`
    }
  }
};
