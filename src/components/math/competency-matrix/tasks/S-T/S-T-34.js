export default {
  id: 'S-T-34',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '1.2',
      title: 'Számok az alakzatokban',
      difficulty: 3,
      scenario: 'Az ábrán egy kék négyzet, egy piros kör és egy zöld háromszög részben fedi egymást, és számokat írtunk beléjük.',
      question: 'Melyik szám van benne a **négyzetben és a körben is**, de **nincs benne a háromszögben**?',
      visual: {
        type: 'figure',
        width: 10,
        height: 7,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 2],
              [6, 2],
              [6, 6.5],
              [1, 6.5]
            ],
            fill: 'none',
            stroke: '#2563eb'
          },
          {
            kind: 'circle',
            c: [6.2, 4.2],
            r: 2.3,
            fill: 'none',
            stroke: '#dc2626'
          },
          {
            kind: 'polygon',
            points: [
              [3.5, 0.5],
              [8.5, 0.5],
              [5.8, 4.5]
            ],
            fill: 'none',
            stroke: '#16a34a'
          },
          {
            kind: 'text',
            at: [2.5, 4.5],
            text: '24',
            size: 16,
            bold: true
          },
          {
            kind: 'text',
            at: [5, 5.2],
            text: '37',
            size: 16,
            bold: true
          },
          {
            kind: 'text',
            at: [5.3, 3],
            text: '51',
            size: 16,
            bold: true
          },
          {
            kind: 'text',
            at: [7.4, 4.2],
            text: '68',
            size: 16,
            bold: true
          },
          {
            kind: 'text',
            at: [5.8, 1.3],
            text: '19',
            size: 16,
            bold: true
          }
        ]
      },
      options: ['24', '37', '51', '68'],
      answer: '37',
      keywords: ['halmazok', 'Venn-diagram', 'metszet'],
      solution: `A kék négyzet és a piros kör közös részében két szám áll: a **37** és az **51**.

Az 51 benne van a zöld háromszögben is, a **37** viszont nincs. Tehát a jó válasz a **37**.`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '1.6',
      title: 'Halmaz elemei',
      difficulty: 2,
      scenario: 'Adott a halmaz: $H = \\{2,\\,4,\\,6,\\,8,\\,10\\}$.',
      question: 'Melyik állítás **IGAZ**?',
      options: ['$3 \\in H$', '$6 \\in H$', '$12 \\in H$', '$H$-nak 4 eleme van'],
      answer: '$6 \\in H$',
      keywords: ['halmaz', 'elem'],
      solution: `A **6** szerepel a halmazban ($H = \\{2,4,6,8,10\\}$) → **$6 \\in H$** IGAZ.

A többi hamis: 3 nem eleme; 12 nem eleme; 5 eleme van, nem 4.

**A helyes válasz: $6 \\in H$.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '1.2',
      title: 'Halmazok metszete',
      difficulty: 2,
      scenario: 'Adott két számhalmaz: $A = \\{2;\\ 4;\\ 6;\\ 8;\\ 10;\\ 12\\}$ és $B = \\{3;\\ 6;\\ 9;\\ 12;\\ 15\\}$.',
      question: 'Melyik az $A \\cap B$ (metszet) halmaz?',
      options: ['{6; 12}', '{2; 3; 4; 6; 8; 9; 10; 12; 15}', '{2; 4; 8; 10}', '{3; 9; 15}'],
      answer: '{6; 12}',
      keywords: ['halmazok', 'metszet', 'halmazművelet'],
      solution: `Az $A \\cap B$ metszet a két halmaz **közös elemeit** tartalmazza.

Mindkét halmazban szerepel a $6$ és a $12$, tehát:
$$A \\cap B = \\mathbf{\\{6;\\ 12\\}}$$

*A $\\{2; 3; 4; 6; 8; 9; 10; 12; 15\\}$ az unió ($A \\cup B$), a $\\{2; 4; 8; 10\\}$ pedig az $A \\setminus B$ különbség.*`
    }
  }
};
