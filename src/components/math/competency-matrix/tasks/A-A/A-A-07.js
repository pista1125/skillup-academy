export default {
  id: 'A-A-07',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Hajóval a kincsig',
      difficulty: 3,
      scenario: 'A kalózok hajója (H) a térképen a piros pontnál áll. A kincs a **K** szigeten van, pontosan **keletre** a hajótól.',
      question: 'Hány rácsnyit kell a hajónak **kelet felé** haladnia, hogy a kincses szigethez érjen?',
      visual: {
        type: 'treasureMap',
        gridW: 10,
        gridH: 7,
        start: {
          label: 'H',
          x: 2,
          y: 3
        },
        islands: [
          {
            label: 'K',
            x: 8,
            y: 3
          },
          {
            label: 'S',
            x: 5,
            y: 6
          }
        ]
      },
      options: ['5', '6', '7', '8'],
      answer: '6',
      keywords: ['égtájak', 'térkép', 'rács'],
      solution: `A térképen a kelet jobbra van (a jobb felső sarokban lévő iránytű szerint).

A hajó a 2. rácsvonalon, a K sziget a 8. rácsvonalon van ugyanabban a sorban.

8 − 2 = **6 rácsnyi** utat kell megtenni.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Kincskereső térkép',
      difficulty: 4,
      scenario: 'A kalózok egy **8 × 6**-os rácsú térképen jelölték a **X-szel jelölt kincset** és három szigetet. Indulj a **hajó (H)** pozíciójából **(1; 1)**, a kincs **K**-val jelölt helyén található.',
      question: 'Mennyi a **hajó** és a **kincs** közötti **vízszintes** távolság (csak $x$ irányban)?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 6,
        start: {
          x: 1,
          y: 1,
          label: 'H'
        },
        islands: [
          {
            x: 3,
            y: 4,
            label: 'A'
          },
          {
            x: 6,
            y: 2,
            label: 'B'
          },
          {
            x: 5,
            y: 5,
            label: 'K'
          }
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '4',
      keywords: ['koordináták', 'térkép', 'távolság'],
      solution: `**Lépések:**

1. Hajó $x$-koordinátája: $1$.
2. Kincs $x$-koordinátája: $5$.
3. Vízszintes távolság: $5 - 1 = \\mathbf{4}$.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Légvonalban a kincsig',
      difficulty: 5,
      scenario: 'A térkép rácsán egy egység a valóságban **50 m**. A hajó a $H(1; 1)$, a kincs a $K(7; 9)$ pontban van.',
      question: 'Milyen messze van légvonalban a kincs a hajótól?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 10,
        points: [
          {
            label: 'H',
            x: 1,
            y: 1
          },
          {
            label: 'K',
            x: 7,
            y: 9,
            color: '#16a34a'
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 1,
            x2: 7,
            y2: 9,
            dashed: true
          }
        ]
      },
      options: ['350 m', '500 m', '700 m', '1000 m'],
      answer: '500 m',
      keywords: ['Pitagorasz-tétel', 'koordináták', 'távolság'],
      solution: `A két pont közti eltérés: $x$-ben $7 - 1 = 6$, $y$-ban $9 - 1 = 8$ egység.

Légvonalban (Pitagorasz-tétel): $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ egység.

$10 \\cdot 50 = \\mathbf{500}$ m.

*A 700 m a rácsvonalak mentén mért út ($6 + 8 = 14$ egység).*`
    }
  }
};
