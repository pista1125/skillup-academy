export default {
  id: 'A-A-47',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'A TÜKÖR szó a tükörben',
      difficulty: 4,
      scenario: 'A **TÜKÖR** szó betűit egyenként megnézzük: melyiknek van **függőleges** szimmetriatengelye (azaz tükörben ugyanúgy néz ki)?',
      question: 'Hány ilyen betű van a TÜKÖR szóban?',
      visual: {
        type: 'figure',
        width: 10,
        height: 2.4,
        shapes: [
          {
            kind: 'text',
            at: [1, 1],
            text: 'T',
            size: 44
          },
          {
            kind: 'text',
            at: [3, 1],
            text: 'Ü',
            size: 44
          },
          {
            kind: 'text',
            at: [5, 1],
            text: 'K',
            size: 44
          },
          {
            kind: 'text',
            at: [7, 1],
            text: 'Ö',
            size: 44
          },
          {
            kind: 'text',
            at: [9, 1],
            text: 'R',
            size: 44
          }
        ]
      },
      options: ['1', '2', '3', '4'],
      answer: '3',
      keywords: ['szimmetria', 'tükrözés', 'betűk'],
      solution: `Nézzük sorban:

- **T** — igen, a szára középen van.
- **Ü** — igen, a két pötty és az U is szimmetrikus.
- **K** — nem, a két ferde szára jobbra áll.
- **Ö** — igen.
- **R** — nem, a hasa jobbra van.

Összesen **3** ilyen betű van: T, Ü, Ö.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Háromszög tükrözése',
      difficulty: 4,
      scenario: 'Tükrözd az $A(1;2), B(4;2), C(2;5)$ háromszöget az **$x$-tengelyre**.',
      question: 'Mik az új **$C\'$** koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 6,
        yMin: -6,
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
            x: 2,
            y: 5
          }
        ]
      },
      options: ['(2; 5)', '(−2; 5)', '(2; −5)', '(−2; −5)'],
      answer: '(2; −5)',
      keywords: ['tengelyes tükrözés'],
      solution: '$x$-tengelyre: $y \\to -y$. $C(2;5) \\to C\'(\\mathbf{2;-5})$.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Eltolt háromszög',
      difficulty: 4,
      scenario: 'Egy háromszöget eltoltunk. Az eltolás az $A(-4; 1)$ csúcsot az $A\'(1; -2)$ pontba vitte.',
      question: 'Hová kerül ugyanennél az eltolásnál a $B(-1; 3)$ csúcs?',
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
            y: 1
          },
          {
            label: 'A\'',
            x: 1,
            y: -2,
            color: '#2563eb'
          },
          {
            label: 'B',
            x: -1,
            y: 3
          }
        ],
        lines: [
          {
            x1: -4,
            y1: 1,
            x2: 1,
            y2: -2,
            dashed: true
          }
        ]
      },
      options: ['(2; 4)', '(4; 0)', '(4; 6)', '(−6; 6)'],
      answer: '(4; 0)',
      keywords: ['eltolás', 'vektor', 'koordináták'],
      solution: `Az eltolás vektora: $\\vec{v} = (1 - (-4);\\ -2 - 1) = (5; -3)$.

$B' = (-1 + 5;\\ 3 - 3) = \\mathbf{(4; 0)}$.

*A (−6; 6) az ellenkező irányú eltolás eredménye.*`
    }
  }
};
