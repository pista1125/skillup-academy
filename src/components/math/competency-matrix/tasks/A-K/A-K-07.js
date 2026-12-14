export default {
  id: 'A-K-07',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Tükrözött alakzat kerülete',
      difficulty: 5,
      scenario: 'Ádám egy szimmetrikus alakzat bal felét rajzolta le a négyzethálóra, ahol egy kis négyzet oldala **1 cm**. A piros szaggatott vonal a tükörtengely.',
      question: 'Hány centiméter lesz a **teljes** alakzat **kerülete**?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [4, 1],
              [1, 1],
              [1, 3],
              [2, 3],
              [2, 5],
              [4, 5]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'line',
            from: [4, 0],
            to: [4, 6],
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['14 cm', '20 cm', '24 cm', '28 cm'],
      answer: '20 cm',
      keywords: ['tengelyes tükrözés', 'kerület', 'szimmetria'],
      solution: `A teljes alakzat kerületét csak a **külső** határvonal adja — a középső piros tükörtengely a belsejébe kerül!

Számoljuk meg a bal fél külső oldalainak hosszát:
- alul: 3 cm
- bal alsó függőleges: 2 cm
- kis vízszintes lépcső: 1 cm
- bal felső függőleges: 2 cm
- felül: 2 cm

A bal fél külső széle: 3 + 2 + 1 + 2 + 2 = **10 cm**.
A jobb fél ennek pontos tükörképe, tehát az is 10 cm.

A teljes kerület: 10 + 10 = **20 cm**.

*Vigyázz: aki a fél alakzat teljes kerületét (14 cm) duplázza meg (28 cm), az a belső tükörtengelyt is kétszer beleszámolja!*`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Szimmetrikus kertrajz',
      difficulty: 6,
      scenario: 'Egy kertterv **függőlegesen szimmetrikus**. A bal oldalon három fontos pont található: kapu $K(-4; 0)$, szökőkút $S(-2; 3)$ és pad $P(-1; -2)$. A jobb oldalon ugyanilyen elrendezés van, tükrözve.',
      question: 'Mik a jobb oldali pontok koordinátái?',
      visual: {
        type: 'symmetryHalf',
        axis: 'vertical',
        halfPoints: [
          {
            x: -4,
            y: 0
          },
          {
            x: -2,
            y: 3
          },
          {
            x: -1,
            y: -2
          }
        ]
      },
      answer: 'K\'(4; 0), S\'(2; 3), P\'(1; −2)',
      keywords: ['szimmetria', 'tükrözés', 'koordináta', 'kertterv'],
      solution: `**Függőleges tengelyre tükrözés:** $x \\to -x$, $y$ változatlan.

1. $K(-4;\\ 0) \\to K'(\\mathbf{4;\\ 0})$.
2. $S(-2;\\ 3) \\to S'(\\mathbf{2;\\ 3})$.
3. $P(-1;\\ -2) \\to P'(\\mathbf{1;\\ -2})$.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '3.2',
      title: 'Tükrözés eltolt tengelyre',
      difficulty: 5,
      scenario: 'A koordináta-rendszerben adott az $A(-1; 1)$ és a $B(2; 5)$ pont. Az $A$ pontot tükrözzük a piros szaggatott **$x = 2$** egyenesre, így kapjuk a $C$ pontot.',
      question: 'Mik a $C$ pont koordinátái, és mekkora az $ABC$ háromszög területe?',
      visual: {
        type: 'coordinateGrid',
        xMin: -2,
        xMax: 6,
        yMin: 0,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: -1,
            y: 1,
            color: '#2563eb'
          },
          {
            label: 'B',
            x: 2,
            y: 5,
            color: '#16a34a'
          }
        ],
        lines: [
          {
            x1: 2,
            y1: 0,
            x2: 2,
            y2: 6,
            color: '#ef4444',
            dashed: true
          },
          {
            x1: -1,
            y1: 1,
            x2: 2,
            y2: 5,
            color: '#2563eb'
          }
        ]
      },
      options: ['C(1; 1), T = 4', 'C(5; 1), T = 12', 'C(5; 1), T = 24', 'C(4; 1), T = 10'],
      answer: 'C(5; 1), T = 12',
      keywords: ['tengelyes tükrözés', 'háromszög területe', 'koordináta-rendszer'],
      solution: `**Tükrözés az $x = 2$ egyenesre:**
Az $A(-1; 1)$ pont $2 - (-1) = 3$ egységre van balra a tengelytől, így a $C$ tükörkép 3 egységre lesz jobbra, azonos $y$-koordinátával:
$C = (2 + 3;\\ 1) = \\mathbf{(5; 1)}$.

**Háromszög területe:**
- Alap: $AC = 5 - (-1) = 6$ egység,
- Magasság ($B$ távolsága az $y = 1$ egyenestől): $m = 5 - 1 = 4$ egység.
$T = \\dfrac{6 \\cdot 4}{2} = \\mathbf{12}$ területegység.

*A C(1; 1) az $y$-tengelyre való tükrözés hibája; a T = 24 pedig elhagyja a 2-vel való osztást.*`
    }
  }
};
