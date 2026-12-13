export default {
  id: 'A-A-21',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '2.1',
      title: 'Melyik szigetre ér?',
      difficulty: 3,
      scenario: 'A csónak a piros **S** pontból indul. Először **3** rácsnyit megy **északra**, aztán **2** rácsnyit **keletre**.',
      question: 'Melyik szigethez érkezik?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 6,
        start: {
          label: 'S',
          x: 1,
          y: 1
        },
        islands: [
          {
            label: 'A',
            x: 3,
            y: 4
          },
          {
            label: 'B',
            x: 4,
            y: 3
          },
          {
            label: 'C',
            x: 1,
            y: 4
          }
        ]
      },
      options: ['Az A szigethez', 'A B szigethez', 'A C szigethez', 'Egyik szigethez sem'],
      answer: 'Az A szigethez',
      keywords: ['égtájak', 'útvonal', 'térkép'],
      solution: `Az iránytű szerint az észak felfelé, a kelet jobbra van.

- 3 rácsnyit északra: az S-ből felfelé 3-at lépünk,
- majd 2-t keletre: jobbra 2-t lépünk.

Ott az **A** sziget van.

*A B szigethez az vezetne, ha 2-t mennénk északra és 3-at keletre.*`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '2.4',
      title: 'Térkép — útvonal',
      difficulty: 4,
      scenario: 'Egy túrázó **(1; 1)** pontból indul: 3 lépés észak, 2 lépés kelet, 1 lépés dél.',
      question: 'Hol lesz végül?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 8,
        start: {
          x: 1,
          y: 1,
          label: 'S'
        },
        islands: [
          {
            x: 3,
            y: 3,
            label: 'C'
          }
        ]
      },
      options: ['(3; 3)', '(3; 4)', '(4; 3)', '(1; 3)'],
      answer: '(3; 3)',
      keywords: ['útvonal', 'égtájak'],
      solution: 'Lépések: $(1;1)\\to(1;4)\\to(3;4)\\to(\\mathbf{3;3})$.'
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '2.4',
      title: 'Vitorlás két szakaszban',
      difficulty: 6,
      scenario: 'Egy vitorlás a kikötőből **8 km**-t halad **északkeletre**, majd **6 km**-t **délkeletre**.',
      question: 'Milyen messze van légvonalban a kikötőtől?',
      visual: {
        type: 'figure',
        width: 6.4,
        height: 4,
        shapes: [
          {
            kind: 'line',
            from: [0.5, 0.5],
            to: [3.33, 3.33],
            color: '#2563eb',
            width: 2.5,
            arrow: true
          },
          {
            kind: 'line',
            from: [3.33, 3.33],
            to: [5.45, 1.21],
            color: '#2563eb',
            width: 2.5,
            arrow: true
          },
          {
            kind: 'line',
            from: [0.5, 0.5],
            to: [5.45, 1.21],
            color: '#94a3b8',
            dashed: true
          },
          {
            kind: 'rightAngle',
            at: [3.33, 3.33],
            d1: [-1, -1],
            d2: [1, -1]
          },
          {
            kind: 'point',
            at: [0.5, 0.5],
            label: 'kikötő',
            color: '#0f172a'
          },
          {
            kind: 'dim',
            from: [0.5, 0.5],
            to: [3.33, 3.33],
            text: '8 km',
            offset: 0.4
          },
          {
            kind: 'dim',
            from: [3.33, 3.33],
            to: [5.45, 1.21],
            text: '6 km',
            offset: 0.4
          },
          {
            kind: 'text',
            at: [6, 3.6],
            text: 'É ↑',
            color: '#ef4444'
          }
        ]
      },
      options: ['2 km', '10 km', '≈ 12 km', '14 km'],
      answer: '10 km',
      keywords: ['égtájak', 'Pitagorasz-tétel', 'derékszög'],
      solution: `Az északkelet és a délkelet iránya **90°**-ot zár be (45° + 45°), ezért a két szakasz egy derékszögű háromszög két befogója.

$d = \\sqrt{8^2 + 6^2} = \\sqrt{100} = \\mathbf{10}$ km.

*A 14 km a megtett út, nem a távolság.*`
    }
  }
};
