export default {
  id: 'A-A-14',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Biciklitúra a rácson',
      difficulty: 4,
      scenario: 'Bence a rácsos térképen az **S** ponttól indult, és a kék útvonalon a **C** pontig tekert. Egy rácsnyi út egy egységnyi.',
      question: 'Hány egységnyi utat tett meg összesen?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'line',
            from: [1, 1],
            to: [1, 4],
            color: '#2563eb',
            width: 3
          },
          {
            kind: 'line',
            from: [1, 4],
            to: [5, 4],
            color: '#2563eb',
            width: 3
          },
          {
            kind: 'line',
            from: [5, 4],
            to: [5, 2],
            color: '#2563eb',
            width: 3,
            arrow: true
          },
          {
            kind: 'point',
            at: [1, 1],
            label: 'S'
          },
          {
            kind: 'point',
            at: [5, 2],
            label: 'C',
            color: '#16a34a'
          }
        ]
      },
      options: ['6', '7', '9', '10'],
      answer: '9',
      keywords: ['útvonal', 'rács', 'hosszúság'],
      solution: `Szakaszonként:

- felfelé: 3 egység,
- jobbra: 4 egység,
- lefelé: 2 egység.

Összesen 3 + 4 + 2 = **9 egység**.

*A 6 egység az S és C közti legrövidebb út lenne, de Bence nem azon ment.*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Kerékpáros útvonal',
      difficulty: 4,
      scenario: 'Kerékpárosunk a **(0; 0)** pontból indul: **4 egységet** keletre, majd **3 egységet** északra megy.',
      question: 'Hány rácsegységet tett meg **összesen**?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 5,
        yMin: -1,
        yMax: 5,
        points: [
          {
            label: 'S',
            x: 0,
            y: 0
          },
          {
            label: 'F',
            x: 4,
            y: 0
          },
          {
            label: 'C',
            x: 4,
            y: 3
          }
        ]
      },
      options: ['5', '6', '7', '12'],
      answer: '7',
      keywords: ['útvonal', 'koordináta'],
      solution: 'Összesen: $4 + 3 = \\mathbf{7}$ rácsegység.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Kerékpárút a térképen',
      difficulty: 5,
      scenario: 'Egy kerékpárút a koordináta-rendszerben az $A(-4; -3)$ pontból a $B(2; -3)$ pontba, onnan egyenesen a $C(5; 1)$ pontba vezet. Egy egység a valóságban **200 m**.',
      question: 'Milyen hosszú a kerékpárút?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 6,
        yMin: -4,
        yMax: 2,
        points: [
          {
            label: 'A',
            x: -4,
            y: -3
          },
          {
            label: 'B',
            x: 2,
            y: -3
          },
          {
            label: 'C',
            x: 5,
            y: 1
          }
        ],
        lines: [
          {
            x1: -4,
            y1: -3,
            x2: 2,
            y2: -3
          },
          {
            x1: 2,
            y1: -3,
            x2: 5,
            y2: 1
          }
        ]
      },
      options: ['1,8 km', '2 km', '2,2 km', '2,6 km'],
      answer: '2,2 km',
      keywords: ['koordináták', 'távolság', 'Pitagorasz-tétel'],
      solution: `- $AB$: vízszintes, $2 - (-4) = 6$ egység.
- $BC$: $x$-ben 3, $y$-ban 4 az eltérés → $\\sqrt{3^2 + 4^2} = 5$ egység.

Összesen $11$ egység: $11 \\cdot 200 = 2200$ m = **2,2 km**.

*A 2,6 km akkor jönne ki, ha a ferde szakaszt „lépcsőzve” ($3 + 4$) mérnénk.*`
    }
  }
};
