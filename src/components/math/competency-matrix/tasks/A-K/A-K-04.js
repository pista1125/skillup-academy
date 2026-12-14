export default {
  id: 'A-K-04',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'L-alakú játszótér',
      difficulty: 5,
      scenario: 'A képen egy L-alakú játszótér alaprajza látható. A sarkok mind derékszögűek, és a méretek méterben vannak megadva.',
      question: 'Mekkora a játszótér **területe**?',
      visual: {
        type: 'figure',
        width: 10,
        height: 7,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [9, 1],
              [9, 3],
              [5, 3],
              [5, 6],
              [1, 6]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [9, 1],
            text: '8 m',
            offset: -0.55
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [1, 6],
            text: '5 m',
            offset: 0.65
          },
          {
            kind: 'dim',
            from: [1, 6],
            to: [5, 6],
            text: '4 m',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [9, 1],
            to: [9, 3],
            text: '2 m',
            offset: -0.65
          }
        ]
      },
      options: ['24 m²', '26 m²', '28 m²', '40 m²'],
      answer: '28 m²',
      keywords: ['terület', 'L-alak', 'téglalapra bontás'],
      solution: `Vágjuk szét a játszóteret egy vízszintes vonallal két téglalapra!

- **Alsó téglalap:** 8 m hosszú és 2 m magas → 8 · 2 = **16 m²**.
- **Felső téglalap:** 4 m széles, magassága pedig 5 − 2 = 3 m → 4 · 3 = **12 m²**.

A két rész együtt: 16 + 12 = **28 m²**.

*Másik út: az egész 8 · 5 = 40 m²-es téglalapból hiányzik a jobb felső 4 · 3 = 12 m²-es sarok → 40 − 12 = 28 m².*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'L-alakú kertterv',
      difficulty: 5,
      scenario: 'Egy kertet **L-alakban** tervezünk. A külső befoglaló téglalap **14 m × 9 m**, de az egyik sarokból egy **5 m × 4 m**-es részt lecsípünk (ott szerszámos ház áll).',
      question: 'Mekkora a kert **területe** és **kerülete**?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 14,
          h: 9
        },
        cut: {
          w: 5,
          h: 4
        },
        unit: 'm'
      },
      answer: 'T = 106 m², K = 46 m',
      keywords: ['terület', 'kerület', 'L-alak', 'kertterv'],
      solution: `**Lépések — terület:**

1. Nagy téglalap: $14 \\cdot 9 = 126$ m².
2. Kivágott rész: $5 \\cdot 4 = 20$ m².
3. $T = 126 - 20 = \\mathbf{106}$ m².

**Lépések — kerület:**

Az L-alak kerülete megegyezik a nagy téglalap kerületével, mert a "lecsípés" két ugyanolyan hosszúságú darabot visszad.

$K = 2 \\cdot (14 + 9) = \\mathbf{46}$ m.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'L alakú terasz térkövezése',
      difficulty: 6,
      scenario: 'Egy L alakú kerti terasz külső befoglaló mérete **10 m × 7 m**, a kivágott sarok mérete **4 m × 3 m**. A teraszt **50 cm × 50 cm**-es térkőlapokkal burkolják. A lapokat **12 darabos** csomagokban árulják (csomag nem bontható), egy csomag ára **7200 Ft**.',
      question: 'Mennyibe kerülnek a burkoláshoz szükséges térkőcsomagok?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 10,
          h: 7
        },
        cut: {
          w: 4,
          h: 3
        },
        unit: 'm'
      },
      options: ['136 800 Ft', '139 200 Ft', '144 000 Ft', '172 800 Ft'],
      answer: '144 000 Ft',
      keywords: ['L alakú terület', 'lefedés', 'felfelé kerekítés', 'költségszámítás'],
      solution: `**Terasz területe:** $10 \\cdot 7 - 4 \\cdot 3 = 70 - 12 = 58\\text{ m}^2$.

**Egy térkőlap területe:** $0{,}5 \\cdot 0{,}5 = 0{,}25\\text{ m}^2$, vagyis $1\\text{ m}^2$-re $4$ lap kell.

**Szükséges lapok:** $58 \\cdot 4 = 232\\text{ db}$.

**Csomagok száma:** $232 : 12 = 19{,}33\\ldots$ — mivel csomag nem bontható, **20 csomagot** kell venni.

**Költség:** $20 \\cdot 7200 = \\mathbf{144\\,000\\text{ Ft}}$.

*A 136 800 Ft a lefelé kerekített 19 csomag ára, a 139 200 Ft törtcsomaggal számol, a 172 800 Ft pedig a kivágott sarok levonása nélkül (24 csomag) adódik.*`
    }
  }
};
