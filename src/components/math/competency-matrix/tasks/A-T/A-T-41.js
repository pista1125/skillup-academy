export default {
  id: 'A-T-41',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Tükrözött pont jelzőszámai',
      difficulty: 4,
      scenario: 'A **P** pont jelzőszámai **(1; 3)**. A piros szaggatott vonal függőleges tükörtengely a 4-es osztásnál.',
      question: 'Mi lesz a **P** pont tükörképének a két jelzőszáma?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'P',
            x: 1,
            y: 3,
            color: '#2563eb'
          }
        ],
        lines: [
          {
            x1: 4,
            y1: 0,
            x2: 4,
            y2: 5,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['(6; 3)', '(7; 3)', '(7; 2)', '(3; 7)'],
      answer: '(7; 3)',
      keywords: ['tükrözés', 'jelzőszám', 'rács'],
      solution: `A **P** pont az 1-es osztásnál van, a piros tükörtengely pedig a 4-esnél, így a távolságuk: 4 − 1 = **3 lépés**.

A tükörkép a tengelytől jobbra is 3 lépésre lesz: 4 + 3 = **7**. A magassága nem változik (3).

A tükörkép jelzőszámai: **(7; 3)**.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Pont vízszintes tükörképe',
      difficulty: 2,
      scenario: 'A **P(3; 5)** pontot tükrözzük a **vízszintes** tengelyre.',
      question: 'Mi lesz a képpont koordinátája?',
      visual: {
        type: 'symmetryHalf',
        axis: 'horizontal',
        halfPoints: [
          {
            x: 3,
            y: 5
          }
        ]
      },
      options: ['(−3; 5)', '(3; −5)', '(−3; −5)', '(5; 3)'],
      answer: '(3; −5)',
      keywords: ['tengelyes tükrözés', 'koordináta'],
      solution: 'Vízszintes tengelyre: $x$ változatlan, $y \\to -y$. $(3;5) \\to (\\mathbf{3;-5})$.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Régi és mai térkép összevetése',
      difficulty: 4,
      scenario: 'Egy természetvédelmi területről két térkép készült: a bal oldali régi térképen az **Észak (É)** jobbra mutat, a jobb oldali mai térképen pedig felfelé. A két térképen a tó alakja változatlan, a régi térképen **X** jelöli az egykori kilátó helyét.',
      question: 'A mai térképen melyik pont jelzi az egykori kilátó helyét?',
      visual: {
        type: 'figure',
        width: 12,
        height: 5.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.3, 0.5],
              [5.5, 0.5],
              [5.5, 4.9],
              [0.3, 4.9]
            ],
            fill: '#fefce8',
            stroke: '#a16207'
          },
          {
            kind: 'text',
            at: [2.9, 5.2],
            text: 'Régi térkép',
            size: 13
          },
          {
            kind: 'line',
            from: [4.2, 4.4],
            to: [5.1, 4.4],
            color: '#dc2626',
            arrow: true,
            width: 2
          },
          {
            kind: 'text',
            at: [4.65, 4.7],
            text: 'É',
            size: 12,
            color: '#dc2626'
          },
          {
            kind: 'circle',
            c: [2.9, 2.5],
            r: 0.75,
            fill: '#bae6fd',
            stroke: '#0284c7'
          },
          {
            kind: 'text',
            at: [2.9, 2.5],
            text: 'TÓ',
            size: 11,
            color: '#0369a1'
          },
          {
            kind: 'point',
            at: [2.9, 4],
            label: 'X',
            color: '#dc2626'
          },
          {
            kind: 'polygon',
            points: [
              [6.5, 0.5],
              [11.7, 0.5],
              [11.7, 4.9],
              [6.5, 4.9]
            ],
            fill: '#f0fdf4',
            stroke: '#15803d'
          },
          {
            kind: 'text',
            at: [9.1, 5.2],
            text: 'Mai térkép',
            size: 13
          },
          {
            kind: 'line',
            from: [11.1, 3.7],
            to: [11.1, 4.6],
            color: '#dc2626',
            arrow: true,
            width: 2
          },
          {
            kind: 'text',
            at: [10.75, 4.35],
            text: 'É',
            size: 12,
            color: '#dc2626'
          },
          {
            kind: 'circle',
            c: [9.1, 2.7],
            r: 0.75,
            fill: '#bae6fd',
            stroke: '#0284c7'
          },
          {
            kind: 'text',
            at: [9.1, 2.7],
            text: 'TÓ',
            size: 11,
            color: '#0369a1'
          },
          {
            kind: 'point',
            at: [9.1, 4.2],
            label: 'A',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [10.6, 2.7],
            label: 'B',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [9.1, 1.2],
            label: 'C',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [7.6, 2.7],
            label: 'D',
            color: '#2563eb'
          }
        ]
      },
      options: ['A pont', 'B pont', 'C pont', 'D pont'],
      answer: 'D pont',
      keywords: ['térkép', 'forgatás', 'égtájak', 'tájékozódás'],
      solution: `A régi térképen az **É** nyíl jobbra mutat. Ha a lapot $90^\\circ$-kal **balra** (az óramutatóval ellentétesen) elforgatjuk, akkor az **É** nyíl felfelé fog mutatni — éppúgy, mint a mai térképen.

Ezzel a $90^\\circ$-os balra forgatással a tótól felfelé lévő **X** pont a tótól **balra** kerül, vagyis a **D pont** helyére.

*Égtájakkal ellenőrizve:* ha jobbra van Észak, akkor felfelé van **Nyugat**. A mai térképen (ahol felfelé van Észak) Nyugat a tótól balra található — ez a **D pont**.`
    }
  }
};
