export default {
  id: 'A-K-36',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Vitorla a négyzethálón',
      difficulty: 6,
      scenario: 'Peti egy derékszögű háromszög alakú vitorlát rajzolt a négyzethálóra. Egy kis négyzet területe **1 cm²**.',
      question: 'Hány **cm²** a vitorla területe?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [1, 5]
            ],
            fill: '#bae6fd',
            stroke: '#0369a1'
          },
          {
            kind: 'rightAngle',
            at: [1, 1],
            d1: [1, 0],
            d2: [0, 1]
          }
        ]
      },
      options: ['10 cm²', '12 cm²', '18 cm²', '24 cm²'],
      answer: '12 cm²',
      keywords: ['terület', 'háromszög', 'felezés'],
      solution: `Egészítsük ki a háromszöget egy téglalappá!

- A téglalap 6 négyzet széles és 4 négyzet magas: 6 · 4 = **24 cm²**.
- A háromszög pontosan ennek a téglalapnak a **fele**.

A vitorla területe: 24 : 2 = **12 cm²**.

*Vigyázz: a 24 cm² az egész téglalap területe — a háromszöghöz el kell felezni!*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.3',
      title: 'Háromszög a koordinátarendszerben',
      difficulty: 6,
      scenario: 'A háromszög csúcsai: $A(0;0)$, $B(6;0)$, $C(2;4)$.',
      question: 'Mekkora a területe?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 7,
        yMin: -1,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 0,
            y: 0
          },
          {
            label: 'B',
            x: 6,
            y: 0
          },
          {
            label: 'C',
            x: 2,
            y: 4
          }
        ]
      },
      options: ['8', '10', '12', '24'],
      answer: '12',
      keywords: ['terület', 'háromszög', 'koordináta'],
      solution: `Alap: $AB = 6$ (az $x$-tengelyen).

Magasság: $C$ $y$-koordinátája = $4$.

$T = \\dfrac{6 \\cdot 4}{2} = \\mathbf{12}$.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.6',
      title: 'Ferde háromszög területe koordinátákból',
      difficulty: 6,
      scenario: 'Egy koordináta-rendszerben az $A(1; 1)$, $B(7; 3)$ és $C(3; 7)$ csúcsú háromszöget ábrázoltuk. A tengelyeken 1 egység **1 cm**.',
      question: 'Mekkora az $ABC$ háromszög területe?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 8,
        points: [
          {
            label: 'A',
            x: 1,
            y: 1
          },
          {
            label: 'B',
            x: 7,
            y: 3
          },
          {
            label: 'C',
            x: 3,
            y: 7
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 1,
            x2: 7,
            y2: 3
          },
          {
            x1: 7,
            y1: 3,
            x2: 3,
            y2: 7
          },
          {
            x1: 3,
            y1: 7,
            x2: 1,
            y2: 1
          }
        ]
      },
      options: ['14 cm²', '16 cm²', '18 cm²', '20 cm²'],
      answer: '16 cm²',
      keywords: ['háromszög területe', 'befoglaló téglalap', 'koordináta-rendszer'],
      solution: `Mivel egyik oldal sem párhuzamos a tengelyekkel, rajzoljunk a háromszög köré egy **befoglaló négyzetet** $x \\in [1; 7]$, $y \\in [1; 7]$ határokkal:

- A befoglaló négyzet területe: $6 \\cdot 6 = 36\\text{ cm}^2$.
- A három felesleges sarok-derékszögű háromszög területe:
  - $AB$ alatt: $\\frac{6 \\cdot 2}{2} = 6\\text{ cm}^2$,
  - $BC$ felett jobbra: $\\frac{4 \\cdot 4}{2} = 8\\text{ cm}^2$,
  - $AC$ mellett balra: $\\frac{2 \\cdot 6}{2} = 6\\text{ cm}^2$.

**Az $ABC$ háromszög területe:** $36 - (6 + 8 + 6) = 36 - 20 = \\mathbf{16\\text{ cm}^2}$.

*A 20 cm² a három levágott háromszög összterülete, nem a bent maradó részé.*`
    }
  }
};
