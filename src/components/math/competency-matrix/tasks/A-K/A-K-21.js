export default {
  id: 'A-K-21',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.6',
      title: 'Kettős tükrözés a négyzethálón',
      difficulty: 7,
      scenario: 'A **P** pontot először tükrözzük a **piros** függőleges tengelyre, majd az így kapott pontot tükrözzük a **kék** vízszintes tengelyre.',
      question: 'Melyik pontba érkezünk a második tükrözés után?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'line',
            from: [4, 0],
            to: [4, 6],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'line',
            from: [0, 3],
            to: [8, 3],
            color: '#2563eb',
            dashed: true
          },
          {
            kind: 'point',
            at: [2, 5],
            label: 'P',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [6, 1],
            label: 'A',
            color: '#16a34a'
          },
          {
            kind: 'point',
            at: [6, 2],
            label: 'B',
            color: '#d97706'
          },
          {
            kind: 'point',
            at: [5, 1],
            label: 'C',
            color: '#7c3aed'
          },
          {
            kind: 'point',
            at: [7, 1],
            label: 'D',
            color: '#db2777'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      keywords: ['kettős tükrözés', 'tengelyes tükrözés', 'négyzetháló'],
      solution: `Végezzük el a két tükrözést egymás után!

1. **Tükrözés a piros függőleges tengelyre:** P a piros vonaltól **2** egységre van balra, ezért tükörképe **2** egységre lesz tőle jobbra, ugyanabban a sorban.
2. **Tükrözés a kék vízszintes tengelyre:** ez az új pont a kék vonaltól **2** egységre van felfelé, ezért tükörképe **2** egységre lesz tőle lefelé, ugyanabban az oszlopban.

Így pontosan az **A** pontba érkezünk!`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Kettős tükrözés',
      difficulty: 7,
      scenario: 'A $P(1;2)$ pontot tükrözzük először az **$x$-tengelyre**, majd az eredményt a **$y$-tengelyre**.',
      question: 'Mik a végpont koordinátái, és ez milyen egyszerűbb transzformációnak felel meg?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        points: [
          {
            label: 'P',
            x: 1,
            y: 2
          }
        ]
      },
      answer: '(−1; −2); középpontos tükrözés az origóra',
      keywords: ['tükrözés', 'transzformáció', 'kompozíció'],
      solution: `1. $P(1;2) \\to P'(1;-2)$ ($x$-tengelyre).
2. $P'(1;-2) \\to P''(\\mathbf{-1;-2})$ ($y$-tengelyre).

Két egymásra merőleges tengelyre tükrözés = **középpontos tükrözés** a metszéspontra (itt az origóra).`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '3.6',
      title: 'Tükrözés két párhuzamos egyenesre',
      difficulty: 7,
      scenario: 'Az $A(-2; 3)$ pontot először az **$x = 1$** (piros) egyenesre tükrözzük ($A_1$), majd az $A_1$ pontot az **$x = 5$** (kék) egyenesre tükrözzük ($A_2$). Ezután bármely más $B(x; y)$ ponttal is elvégezzük ugyanezt a két tükrözést ebben a sorrendben.',
      question: 'Mik $A_2$ koordinátái, és milyen egyetlen transzformációval helyettesíthető ez a két tükrözés?',
      visual: {
        type: 'coordinateGrid',
        xMin: -3,
        xMax: 7,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: -2,
            y: 3,
            color: '#16a34a'
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 0,
            x2: 1,
            y2: 5,
            color: '#ef4444',
            dashed: true
          },
          {
            x1: 5,
            y1: 0,
            x2: 5,
            y2: 5,
            color: '#2563eb',
            dashed: true
          }
        ]
      },
      options: [
        'A₂(6; 3), eltolás 8 egységgel jobbra',
        'A₂(2; 3), eltolás 4 egységgel jobbra',
        'A₂(6; 3), tükrözés az x = 3 egyenesre',
        'A₂(−10; 3), eltolás 8 egységgel balra'
      ],
      answer: 'A₂(6; 3), eltolás 8 egységgel jobbra',
      keywords: ['kettős tükrözés', 'párhuzamos tengelyek', 'eltolás'],
      solution: `**Kövesd az $A(-2; 3)$ pontot:**
1. $x = 1$-re tükrözve (távolság $1 - (-2) = 3$): $A_1 = (1 + 3;\\ 3) = (4; 3)$.
2. $x = 5$-re tükrözve (távolság $5 - 4 = 1$): $A_2 = (5 + 1;\\ 3) = \\mathbf{(6; 3)}$.

**Általánosan bármely $(x; y)$ pontra:**
$(x; y) \\to (2 - x; y) \\to (10 - (2 - x); y) = (x + 8; y)$.

Két párhuzamos tengelyre való egymás utáni tükrözés mindig **eltolás**, amelynek nagysága a két tengely távolságának ($5 - 1 = 4$) a **kétszerese**, vagyis **8 egység jobbra**.

*A (−10; 3) a fordított sorrendű tükrözés eredménye; a 4 egység elfelejti megkétszerezni a tengelyek távolságát.*`
    }
  }
};
