export default {
  id: 'A-A-05',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Kerítés a veteményes körül',
      difficulty: 3,
      scenario: 'Nagypapa téglalap alakú veteményese **8 m** hosszú és **5 m** széles. Körbekeríti, de **1 m** széles kaput hagy, oda nem kell kerítés.',
      question: 'Hány méter kerítésre van szüksége?',
      visual: {
        type: 'rectangle',
        widthM: 8,
        heightM: 5,
        label: 'veteményes',
        fill: '#dcfce7'
      },
      options: ['24 m', '25 m', '26 m', '40 m'],
      answer: '25 m',
      keywords: ['kerület', 'téglalap'],
      solution: `A téglalap kerülete: 8 + 5 + 8 + 5 = **26 m**.

A kapu helyére nem kell kerítés: 26 − 1 = **25 m**.

*A 40 a veteményes területe (8 · 5 = 40 m²) — az most nem kell.*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Kertterv — kerítés',
      difficulty: 3,
      scenario: 'Egy **téglalap alakú** kertet **12 m × 7 m** méretűre tervezünk. A kert köré kerítést építünk, de az egyik **7 m-es** oldalra kaput teszünk, ott nincs kerítés.',
      question: 'Hány **méter** kerítésre lesz szükség?',
      visual: {
        type: 'rectangle',
        widthM: 12,
        heightM: 7,
        label: 'kert',
        fill: '#c9e8b0',
        unit: 'm'
      },
      answer: '31 m',
      keywords: ['kerület', 'gyakorlati feladat'],
      solution: `**Lépések:**

1. Teljes kerület: $K = 2 \\cdot (12 + 7) = 38$ m.
2. Egy 7 m-es oldalt kihagyunk: $38 - 7 = \\mathbf{31}$ m.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Átlós ösvény a kertben',
      difficulty: 4,
      scenario: 'Egy téglalap alakú park **24 m** hosszú és **10 m** széles. Az egyik sarkától a szemközti sarkáig egyenes ösvényt építenek.',
      question: 'Milyen hosszú lesz az ösvény?',
      visual: {
        type: 'figure',
        width: 12,
        height: 5.6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.5],
              [11.5, 0.5],
              [11.5, 5.1],
              [0.5, 5.1]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'line',
            from: [0.5, 0.5],
            to: [11.5, 5.1],
            color: '#92400e',
            dashed: true,
            width: 2.5
          },
          {
            kind: 'rightAngle',
            at: [11.5, 0.5],
            d1: [-1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [0.5, 0.5],
            to: [11.5, 0.5],
            text: '24 m',
            offset: -0.4
          },
          {
            kind: 'dim',
            from: [11.5, 0.5],
            to: [11.5, 5.1],
            text: '10 m',
            offset: -0.6
          }
        ]
      },
      options: ['22 m', '26 m', '30 m', '34 m'],
      answer: '26 m',
      keywords: ['Pitagorasz-tétel', 'átló', 'téglalap'],
      solution: `Az ösvény egy derékszögű háromszög átfogója, a befogók 24 m és 10 m.

$c = \\sqrt{24^2 + 10^2} = \\sqrt{576 + 100} = \\sqrt{676} = \\mathbf{26}$ m.

*A 34 m a két oldal összege — a kerülő út a park szélén.*`
    }
  }
};
