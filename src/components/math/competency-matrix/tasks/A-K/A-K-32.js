export default {
  id: 'A-K-32',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '3.1',
      title: 'Négy jelzőszámos pont',
      difficulty: 4,
      scenario: 'A négyzethálós térképen négy pontot jelöltünk be: **A(1; 1)**, **B(5; 1)**, **C(5; 5)** és **D(1; 5)**. (Az első szám a jobbra, a második a felfelé lépések száma.)',
      question: 'Milyen síkidomot kapunk, ha sorban összekötjük a négy pontot?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: 1,
            y: 1
          },
          {
            label: 'B',
            x: 5,
            y: 1
          },
          {
            label: 'C',
            x: 5,
            y: 5
          },
          {
            label: 'D',
            x: 1,
            y: 5
          }
        ]
      },
      options: ['Négyzet', 'Nem négyzet téglalap', 'Háromszög', 'Ötszög'],
      answer: 'Négyzet',
      keywords: ['helymeghatározás', 'jelzőszám', 'négyzet'],
      solution: `Mérjük meg az oldalak hosszát a rácson!

- A-tól B-ig vízszintesen: 5 − 1 = **4 egység**
- B-től C-ig függőlegesen: 5 − 1 = **4 egység**
- C-től D-ig: **4 egység**, D-től A-ig: **4 egység**

A szögek a rácsvonalak miatt derékszögek, és mind a négy oldal egyenlő hosszú, ezért az alakzat egy **négyzet**.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'Négy pont — milyen alakzat?',
      difficulty: 6,
      scenario: 'A pontok: $A(1;1)$, $B(5;1)$, $C(5;4)$, $D(1;4)$.',
      question: 'Milyen négyszöget alkotnak, és mekkora a területe?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: 1,
            y: 1
          },
          {
            label: 'B',
            x: 5,
            y: 1
          },
          {
            label: 'C',
            x: 5,
            y: 4
          },
          {
            label: 'D',
            x: 1,
            y: 4
          }
        ]
      },
      answer: 'Téglalap, T = 12',
      keywords: ['koordináta', 'négyszög', 'terület'],
      solution: `Oldalak: $AB = 4$, $BC = 3$, $CD = 4$, $DA = 3$. Szögek derékszögűek → **téglalap**.

$T = 4 \\cdot 3 = \\mathbf{12}$ területegység.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '3.2',
      title: 'Rombusz a koordináta-rendszerben',
      difficulty: 6,
      scenario: 'A koordináta-rendszerben az $A(-4; 1)$, $B(0; 4)$, $C(4; 1)$ és $D(0; -2)$ pontokat összekötjük ebben a sorrendben. A tengelyeken 1 egység **1 cm**.',
      question: 'Mekkora az $ABCD$ négyszög **kerülete** és **területe**?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -3,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: -4,
            y: 1
          },
          {
            label: 'B',
            x: 0,
            y: 4
          },
          {
            label: 'C',
            x: 4,
            y: 1
          },
          {
            label: 'D',
            x: 0,
            y: -2
          }
        ],
        lines: [
          {
            x1: -4,
            y1: 1,
            x2: 0,
            y2: 4
          },
          {
            x1: 0,
            y1: 4,
            x2: 4,
            y2: 1
          },
          {
            x1: 4,
            y1: 1,
            x2: 0,
            y2: -2
          },
          {
            x1: 0,
            y1: -2,
            x2: -4,
            y2: 1
          }
        ]
      },
      options: [
        'K = 20 cm, T = 24 cm²',
        'K = 20 cm, T = 48 cm²',
        'K = 28 cm, T = 24 cm²',
        'K = 20 cm, T = 25 cm²'
      ],
      answer: 'K = 20 cm, T = 24 cm²',
      keywords: ['koordináta-rendszer', 'rombusz', 'Pitagorasz-tétel'],
      solution: `**1. Az átlók hossza:**
- $AC$ vízszintes ($y = 1$): $e = 4 - (-4) = 8\\text{ cm}$.
- $BD$ függőleges ($x = 0$): $f = 4 - (-2) = 6\\text{ cm}$.
A két átló merőlegesen felezi egymást a $(0; 1)$ pontban, tehát az alakzat **rombusz**.

**2. Oldalhossz és kerület (Pitagorasz-tétel a félátlókkal):**
$a = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5\\text{ cm} \\implies K = 4 \\cdot 5 = \\mathbf{20\\text{ cm}}$.

**3. Terület:**
$T = \\frac{e \\cdot f}{2} = \\frac{8 \\cdot 6}{2} = \\mathbf{24\\text{ cm}^2}$.

*A 48 cm² a 2-vel való osztás elhagyása, a 25 cm² pedig akkor jön ki, ha négyzetnek ($5^2$) gondoljuk a rombuszt.*`
    }
  }
};
