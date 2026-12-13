export default {
  id: 'A-A-17',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'Számjegyek tükörben',
      difficulty: 3,
      scenario: 'Az alábbi számjegyeket **függőleges** tengelyre tükrözzük (mintha tükör elé tartanánk őket).',
      question: 'Melyik számjegy tükörképe **más**, mint az eredeti?',
      visual: {
        type: 'figure',
        width: 6,
        height: 2.4,
        shapes: [
          {
            kind: 'text',
            at: [1, 1],
            text: '0',
            size: 44
          },
          {
            kind: 'text',
            at: [3, 1],
            text: '8',
            size: 44
          },
          {
            kind: 'text',
            at: [5, 1],
            text: '3',
            size: 44
          }
        ]
      },
      options: ['0', '8', '3', 'Mindegyik ugyanolyan marad.'],
      answer: '3',
      keywords: ['tükrözés', 'szimmetria'],
      solution: `A **0** és a **8** bal és jobb oldala egyforma, ezért a tükörképük ugyanolyan.

A **3** minden íve jobbra domborodik; tükörben balra fordul, így a tükörképe más. (A 3-nak csak **vízszintes** szimmetriatengelye van.)`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Tükrözés a $y$-tengelyre',
      difficulty: 3,
      scenario: 'Egy háromszög csúcsai $A(2;1)$, $B(5;3)$, $C(3;6)$. Tükrözzük a $y$-tengelyre.',
      question: 'Mik lesznek a **B\'** képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -6,
        xMax: 6,
        yMin: -1,
        yMax: 7,
        points: [
          {
            label: 'A',
            x: 2,
            y: 1
          },
          {
            label: 'B',
            x: 5,
            y: 3
          },
          {
            label: 'C',
            x: 3,
            y: 6
          }
        ]
      },
      options: ['(−5; 3)', '(5; −3)', '(−5; −3)', '(3; 5)'],
      answer: '(−5; 3)',
      keywords: ['tengelyes tükrözés', 'koordináta'],
      solution: `$y$-tengelyre: $x \\to -x$, $y$ változatlan.

$B(5;3) \\to B'(\\mathbf{-5;3})$.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.4',
      title: 'Tükrözés, majd eltolás',
      difficulty: 5,
      scenario: 'Az $ABC$ háromszög csúcsai: $A(1; 2)$, $B(4; 2)$, $C(4; 6)$. A háromszöget először az $y$ tengelyre tükrözzük, majd a képet a $\\vec{v}(2; -3)$ vektorral eltoljuk.',
      question: 'Hová kerül végül a $C$ csúcs?',
      visual: {
        type: 'coordinateGrid',
        xMin: -6,
        xMax: 6,
        yMin: -1,
        yMax: 7,
        points: [
          {
            label: 'A',
            x: 1,
            y: 2
          },
          {
            label: 'B',
            x: 4,
            y: 2
          },
          {
            label: 'C',
            x: 4,
            y: 6
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 2,
            x2: 4,
            y2: 2
          },
          {
            x1: 4,
            y1: 2,
            x2: 4,
            y2: 6
          },
          {
            x1: 4,
            y1: 6,
            x2: 1,
            y2: 2
          }
        ]
      },
      options: ['(−2; 3)', '(6; 3)', '(−6; 9)', '(2; 3)'],
      answer: '(−2; 3)',
      keywords: ['tengelyes tükrözés', 'eltolás', 'transzformációk egymás után'],
      solution: `1. Tükrözés az $y$ tengelyre: $C(4; 6) \\to (-4; 6)$.
2. Eltolás $(2; -3)$-mal: $(-4 + 2;\\ 6 - 3) = \\mathbf{(-2; 3)}$.

*A (6; 3) a tükrözés kihagyásával jönne ki.*`
    }
  }
};
