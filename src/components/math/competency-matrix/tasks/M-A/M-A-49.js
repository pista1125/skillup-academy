export default {
  id: 'M-A-49',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '2.4',
      title: 'A hátizsák és a könyvek tömege',
      difficulty: 6,
      scenario: 'Egy üres iskolatáska tömege **750 g**. Amikor Bálint beletett **5 egyforma** tankönyvet, a mérleg az ábrán látható értéket mutatta.',
      question: 'Hány gramm egyetlen tankönyv tömege?',
      visual: {
        type: 'scale',
        min: 0,
        max: 3000,
        step: 500,
        value: 2500,
        unit: 'g',
        label: 'Megpakolt iskolatáska tömege'
      },
      options: ['300 g', '350 g', '400 g', '500 g'],
      answer: '350 g',
      keywords: ['skála', 'tömeg', 'kivonás', 'osztás'],
      solution: `Olvassuk le a mérlegről az össztömeget: **2500 g**.

- vegyük le belőle az üres táska tömegét: 2500 − 750 = **1750 g** (ez az 5 tankönyv)
- osszuk el 5 egyenlő részre: 1750 : 5 = **350 g**

*Vigyázz: az 500 g akkor jön ki, ha elfelejted levonni az üres táska tömegét (2500 : 5 = 500)!*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'Koordináta — pont elhelyezése',
      difficulty: 4,
      scenario: 'Egy koordináta-rendszerben négy pont található: $A(2, 3)$, $B(-1, 4)$, $C(3, -2)$, $D(0, 0)$.',
      question: 'Melyik pont található a **második síknegyedben**?',
      visual: {
        type: 'coordinateGrid',
        caption: 'Koordináta-rendszer',
        points: [
          {
            x: 2,
            y: 3,
            label: 'A'
          },
          {
            x: -1,
            y: 4,
            label: 'B'
          },
          {
            x: 3,
            y: -2,
            label: 'C'
          },
          {
            x: 0,
            y: 0,
            label: 'D'
          }
        ],
        xRange: [-5, 5],
        yRange: [-5, 5]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['koordináta', 'síknegyed'],
      solution: 'A második síknegyed: $x < 0, y > 0$. $B(-1, 4)$ megfelelő → **B**.'
    },
    8: {
      contentSub: '1.1.1',
      thinkingSub: '2.1',
      title: 'Hőmérő skála — leolvasás és csökkenés',
      difficulty: 3,
      scenario: 'Egy laboratóriumi hőmérő egyenlő osztásközű skáláján a **K** pont mutatja a kiindulási hőmérsékletet (°C-ban). Egy hűtési kísérlet során a hőmérséklet innen **14 °C**-kal csökken.',
      question: 'Mennyi lesz a hőmérséklet a hűtés után?',
      visual: {
        type: 'numberLine',
        min: -20,
        max: 60,
        divisions: 16,
        labelEvery: 4,
        points: [
          {
            x: 5,
            label: 'K'
          }
        ]
      },
      options: ['−13 °C', '−10 °C', '−9 °C', '19 °C'],
      answer: '−9 °C',
      keywords: ['számegyenes', 'skála', 'negatív számok'],
      solution: `**Egy osztásköz értéke:** a $0$ és a $20$ között **4** egyenlő rész van, tehát egy osztásköz $20 : 4 = 5$ °C.

**A K pont értéke:** egy osztással van a $0$ felett, vagyis $K = 5$ °C.

**14 °C-os csökkenés után:**
$$5 - 14 = \\mathbf{-9}\\text{ °C}$$

*A −13 °C akkor jön ki, ha egy osztásközt 1 °C-nak olvasunk ($1 - 14 = -13$); a 19 °C pedig összeadás eredménye.*`
    }
  }
};
