export default {
  id: 'A-A-35',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'A tábor alaprajza',
      difficulty: 4,
      scenario: 'A nyári tábor téglalap alakú területének négy sarka a rácson: **(1; 1)**, **(5; 1)**, **(5; 4)** és **(1; 4)**. Egy kis négyzet **100 m²**.',
      question: 'Mekkora a tábor területe?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: '',
            x: 1,
            y: 1
          },
          {
            label: '',
            x: 5,
            y: 1
          },
          {
            label: '',
            x: 5,
            y: 4
          },
          {
            label: '',
            x: 1,
            y: 4
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 1,
            x2: 5,
            y2: 1
          },
          {
            x1: 5,
            y1: 1,
            x2: 5,
            y2: 4
          },
          {
            x1: 5,
            y1: 4,
            x2: 1,
            y2: 4
          },
          {
            x1: 1,
            y1: 4,
            x2: 1,
            y2: 1
          }
        ]
      },
      options: ['700 m²', '1200 m²', '1400 m²', '2000 m²'],
      answer: '1200 m²',
      keywords: ['koordináták', 'terület', 'téglalap'],
      solution: `A téglalap szélessége 5 − 1 = **4** rácsnyi, magassága 4 − 1 = **3** rácsnyi.

Kis négyzetek száma: 4 · 3 = **12**.

Egy négyzet 100 m², tehát 12 · 100 = **1200 m²**.

*Vigyázz: a területhez a két oldalt **összeszorozzuk** (4 · 3), nem összeadjuk (4 + 3 = 7).*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Csillagkép — koordináták',
      difficulty: 4,
      scenario: 'Egy csillagtérképen négy csillag látható: **A(1; 2)**, **B(4; 2)**, **C(4; 5)**, **D(1; 5)**. Ezek a csillagok egy négyszöget alkotnak.',
      question: 'Mekkora a négyszög **területe**?',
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
            y: 5
          },
          {
            label: 'D',
            x: 1,
            y: 5
          }
        ]
      },
      options: ['6', '9', '12', '15'],
      answer: '9',
      keywords: ['koordináta', 'terület', 'téglalap'],
      solution: `A négy pont egy tengelyekkel párhuzamos **téglalapot** alkot.

- AB vízszintes oldal: $|4 - 1| = 3$ egység.
- AD függőleges oldal: $|5 - 2| = 3$ egység.

Ez valójában egy **négyzet** $3 \\times 3$-as. Területe: $3 \\cdot 3 = \\mathbf{9}$ egység².`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Trapéz a koordináta-rendszerben',
      difficulty: 5,
      scenario: 'Egy virágágyás sarkai a koordináta-rendszerben: $A(-4; -2)$, $B(4; -2)$, $C(2; 3)$, $D(-2; 3)$. Egy egység 1 m.',
      question: 'Mekkora a virágágyás területe?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -3,
        yMax: 4,
        points: [
          {
            label: 'A',
            x: -4,
            y: -2
          },
          {
            label: 'B',
            x: 4,
            y: -2
          },
          {
            label: 'C',
            x: 2,
            y: 3
          },
          {
            label: 'D',
            x: -2,
            y: 3
          }
        ],
        lines: [
          {
            x1: -4,
            y1: -2,
            x2: 4,
            y2: -2
          },
          {
            x1: 4,
            y1: -2,
            x2: 2,
            y2: 3
          },
          {
            x1: 2,
            y1: 3,
            x2: -2,
            y2: 3
          },
          {
            x1: -2,
            y1: 3,
            x2: -4,
            y2: -2
          }
        ]
      },
      options: ['24 m²', '30 m²', '40 m²', '60 m²'],
      answer: '30 m²',
      keywords: ['trapéz', 'terület', 'koordináták'],
      solution: `Az $AB$ és $DC$ oldal párhuzamos (vízszintes), tehát trapéz.

- $AB = 8$, $DC = 4$, a magasság $3 - (-2) = 5$.

$T = \\dfrac{8 + 4}{2} \\cdot 5 = \\mathbf{30}$ m².

*A 60 a 2-vel való osztás elhagyásával jönne ki.*`
    }
  }
};
