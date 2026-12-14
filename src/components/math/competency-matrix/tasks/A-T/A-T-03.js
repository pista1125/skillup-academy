export default {
  id: 'A-T-03',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '1.1',
      title: 'Melyik az ötszög?',
      difficulty: 1,
      scenario: 'Máté négy különböző sokszöget vágott ki színes papírból, és betűkkel jelölte meg őket.',
      question: 'Melyik betűvel jelölt síkidom **ötszög**?',
      visual: {
        type: 'figure',
        width: 12,
        height: 4,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 1],
              [2.5, 1],
              [1.5, 3]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af',
            label: 'A'
          },
          {
            kind: 'polygon',
            points: [
              [3.5, 1],
              [5.5, 1],
              [5.5, 3],
              [3.5, 3]
            ],
            fill: '#dcfce7',
            stroke: '#166534',
            label: 'B'
          },
          {
            kind: 'polygon',
            points: [
              [6.8, 1],
              [8.2, 1],
              [8.6, 2.2],
              [7.5, 3.1],
              [6.4, 2.2]
            ],
            fill: '#fef3c7',
            stroke: '#92400e',
            label: 'C'
          },
          {
            kind: 'polygon',
            points: [
              [9.8, 1],
              [11, 1],
              [11.6, 2],
              [11, 3],
              [9.8, 3],
              [9.2, 2]
            ],
            fill: '#fce7f3',
            stroke: '#9d174d',
            label: 'D'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['sokszög', 'ötszög', 'síkidom'],
      solution: `Számoljuk meg a síkidomok oldalait:
- **A**: 3 oldal (háromszög)
- **B**: 4 oldal (négyszög)
- **C**: 5 oldal (**ötszög**)
- **D**: 6 oldal (hatszög)

Az ötszög tehát a **C** alakzat.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.1',
      title: 'Háromszög oldalai',
      difficulty: 3,
      scenario: 'Egy egyenlő szárú háromszög alapja **8 cm**, szárai **5-5 cm** hosszúak.',
      question: 'Mekkora a háromszög **kerülete**?',
      visual: {
        type: 'triangle',
        type2: 'isosceles',
        base: 8,
        side: 5,
        unit: 'cm'
      },
      options: ['13 cm', '16 cm', '18 cm', '40 cm'],
      answer: '18 cm',
      keywords: ['kerület', 'háromszög'],
      solution: `**Kerület = oldalak összege:**

$K = 5 + 5 + 8 = \\mathbf{18}$ cm.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Létra a ház falánál',
      difficulty: 3,
      scenario: 'Egy **10 m** hosszú létrát egy függőleges falnak támasztanak a vízszintes talajon. A létra alja **6 m**-re van a faltól.',
      question: 'Milyen magasan éri el a létra teteje a falat?',
      visual: {
        type: 'figure',
        width: 9,
        height: 6.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.5, 0.8],
              [5.7, 0.8],
              [1.5, 5.8]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'rightAngle',
            at: [1.5, 0.8],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [1.5, 0.8],
            to: [5.7, 0.8],
            text: '6 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [1.5, 5.8],
            to: [1.5, 0.8],
            text: '?',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [5.7, 0.8],
            to: [1.5, 5.8],
            text: '10 m',
            offset: -0.55
          }
        ]
      },
      options: ['4 m', '7 m', '8 m', '9 m'],
      answer: '8 m',
      keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'befogó'],
      solution: `A fal, a talaj és a létra derékszögű háromszöget alkot: az átfogó $10$ m, az egyik befogó $6$ m.

Pitagorasz-tétellel a másik befogó ($m$):
$m = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = \\mathbf{8}$ m.

*A 4 m a két hossz egyszerű különbsége ($10 - 6$), ami nem adja meg a derékszögű háromszög hiányzó oldalát.*`
    }
  }
};
