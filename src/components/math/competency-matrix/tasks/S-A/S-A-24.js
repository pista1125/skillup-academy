export default {
  id: 'S-A-24',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '2.4',
      title: 'Számok három alakzatban',
      difficulty: 6,
      scenario: 'Az ábrán egy kék **téglalap**, egy zöld **kör** és egy piros **háromszög** részben fedi egymást, bennük pedig számok láthatók.',
      question: 'Melyik szám van benne a **téglalapban és a körben is**, de **nincs benne a háromszögben**?',
      visual: {
        type: 'figure',
        width: 10,
        height: 7,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.8, 1.5],
              [6.2, 1.5],
              [6.2, 5.5],
              [0.8, 5.5]
            ],
            fill: 'none',
            stroke: '#2563eb'
          },
          {
            kind: 'circle',
            c: [6, 3.8],
            r: 2.4,
            fill: 'none',
            stroke: '#16a34a'
          },
          {
            kind: 'polygon',
            points: [
              [3, 0.6],
              [9.2, 0.6],
              [6.1, 4.4]
            ],
            fill: 'none',
            stroke: '#dc2626'
          },
          {
            kind: 'text',
            at: [2.2, 3.8],
            text: '12',
            size: 15
          },
          {
            kind: 'text',
            at: [4.5, 4.6],
            text: '18',
            size: 15
          },
          {
            kind: 'text',
            at: [5.2, 2.6],
            text: '25',
            size: 15
          },
          {
            kind: 'text',
            at: [7.4, 4.5],
            text: '31',
            size: 15
          },
          {
            kind: 'text',
            at: [6.8, 2.2],
            text: '44',
            size: 15
          },
          {
            kind: 'text',
            at: [4, 1],
            text: '57',
            size: 15
          }
        ]
      },
      options: ['A 12', 'A 18', 'A 25', 'A 31'],
      answer: 'A 18',
      keywords: ['logika', 'halmazok', 'feltétel'],
      solution: `Vizsgáljuk meg a válaszlehetőségeket sorban:

- **12:** csak a téglalapban van benne (a körön kívül esik).
- **18:** benne van a kék téglalapban és a zöld körben is, és a piros háromszög felett van (tehát nincs benne).
- **25:** mindhárom alakzatban benne van (a háromszögben is!).
- **31:** csak a zöld körben van benne (a téglalapon kívül).

A helyes válasz tehát **a 18**.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Hőmérséklet — terjedelem',
      difficulty: 3,
      scenario: 'Egy hét délutáni hőmérsékletei Celsius-fokban: $18, 22, 15, 25, 20, 17, 23$.',
      question: 'Mennyi a **terjedelem**?',
      options: ['5', '8', '10', '12'],
      answer: '10',
      keywords: ['terjedelem'],
      solution: `$$R = x_{\\max} - x_{\\min} = 25 - 15 = \\mathbf{10}$$

**A helyes válasz: 10.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Két dobókocka — a nagyobbik legalább 5',
      difficulty: 7,
      scenario: 'Két szabályos dobókockával dobunk egyszerre, és csak a **nagyobbik** dobott számot jegyezzük fel (egyenlő dobásoknál a közös értéket).',
      question: 'Mi a valószínűsége, hogy a feljegyzett szám **legalább 5**?',
      visual: null,
      options: ['1/3', '4/9', '5/9', '2/3'],
      answer: '5/9',
      keywords: ['valószínűség', 'komplementer esemény', 'két dobókocka'],
      solution: `Használjuk a **komplementer (ellentett) eseményt**! Akkor **nem** lesz legalább 5 a nagyobbik szám, ha **mindkét** kockával legfeljebb 4-et dobunk (1, 2, 3 vagy 4).

- Mindkét kocka $\\le 4$: $4 \\cdot 4 = 16$ eset a $6 \\cdot 6 = 36$-ból.
- A komplementer valószínűsége: $P(\\text{mindkettő } \\le 4) = \\frac{16}{36} = \\frac{4}{9}$.

Tehát annak valószínűsége, hogy legalább az egyik kocka 5 vagy 6:
$$P = 1 - \\frac{4}{9} = \\mathbf{\\frac{5}{9}}$$

*A 2/3 ($\\frac{1}{3} + \\frac{1}{3}$) tipikus hiba: kétszer számolja azokat az eseteket, amikor mindkét kockán 5 vagy 6 van. A 4/9 maga a komplementer esemény.*`
    }
  }
};
