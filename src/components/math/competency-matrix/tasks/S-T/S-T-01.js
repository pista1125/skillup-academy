export default {
  id: 'S-T-01',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kedvenc gyümölcsök a 4.a-ban',
      difficulty: 1,
      scenario: 'A 4.a osztály tanulói megszavazták a kedvenc gyümölcsüket. Az eredményt az oszlopdiagram mutatja.',
      question: 'Mennyivel többen választották az **epret**, mint a **körtét**?',
      visual: {
        type: 'barChart',
        yLabel: 'Tanulók (fő)',
        yMax: 14,
        bars: [
          {
            label: 'Alma',
            value: 9,
            color: '#ef4444'
          },
          {
            label: 'Eper',
            value: 12,
            color: '#ec4899'
          },
          {
            label: 'Banán',
            value: 7,
            color: '#eab308'
          },
          {
            label: 'Körte',
            value: 6,
            color: '#22c55e'
          }
        ]
      },
      options: ['4 fővel', '5 fővel', '6 fővel', '7 fővel'],
      answer: '6 fővel',
      keywords: ['oszlopdiagram', 'leolvasás', 'különbség'],
      solution: `Leolvassuk a két oszlop értékét:
- Eper: **12 fő**
- Körte: **6 fő**

A különbség: 12 − 6 = **6 fővel** többen választották az epret.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kedvenc gyümölcsök — oszlopdiagram',
      difficulty: 2,
      scenario: 'A 6.a osztályban megkérdezték a tanulókat, melyik a kedvenc gyümölcsük. A válaszokat az alábbi oszlopdiagram mutatja.',
      question: 'Hány tanuló választotta az **almát**?',
      visual: {
        type: 'barChart',
        xLabel: 'Gyümölcs',
        yLabel: 'Tanulók száma',
        yMin: 0,
        yMax: 12,
        bars: [
          {
            label: 'Alma',
            value: 8,
            color: '#ef4444'
          },
          {
            label: 'Banán',
            value: 6,
            color: '#facc15'
          },
          {
            label: 'Körte',
            value: 4,
            color: '#22c55e'
          },
          {
            label: 'Szőlő',
            value: 5,
            color: '#8b5cf6'
          },
          {
            label: 'Eper',
            value: 7,
            color: '#ec4899'
          }
        ]
      },
      options: ['6', '7', '8', '10'],
      answer: '8',
      keywords: ['oszlopdiagram', 'adatleolvasás'],
      solution: `**Leolvasás az oszlopdiagramról:**

Az **alma** oszlopa a **8**-as értékig ér fel.

**A helyes válasz: 8 tanuló.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Ügyfélszolgálati várakozás — oszlopdiagram',
      difficulty: 3,
      scenario: 'Egy városi ügyfélszolgálaton felmérték, átlagosan hány percet kell várni a sorra kerülésre az egyes kétórás idősávokban. Nóra olyan időpontban szeretne érkezni, amikor a várható várakozási idő **legfeljebb 15 perc**.',
      question: 'Az alábbi időpontok közül melyik felel meg Nóra feltételének?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: '8–10',
            value: 18,
            color: '#2563eb'
          },
          {
            label: '10–12',
            value: 32,
            color: '#2563eb'
          },
          {
            label: '12–14',
            value: 24,
            color: '#2563eb'
          },
          {
            label: '14–16',
            value: 12,
            color: '#2563eb'
          },
          {
            label: '16–18',
            value: 20,
            color: '#2563eb'
          }
        ],
        xLabel: 'Idősáv (óra)',
        yLabel: 'Várakozási idő (perc)',
        yMax: 35
      },
      options: ['9:20', '11:10', '14:40', '16:30'],
      answer: '14:40',
      keywords: ['oszlopdiagram', 'adatleolvasás', 'időintervallum', 'legfeljebb'],
      solution: `A „legfeljebb 15 perc” azt jelenti, hogy a várakozási idő $\\le 15$ perc.

A diagramról leolvasható, hogy csak a **14–16 órás** idősávban teljesül ez ($12 \\le 15$ perc).

A megadott időpontok közül a **14:40** esik ebbe az idősávba.

*A 9:20 a 8–10 órás sávba esik (18 perc), ami már meghaladja a 15 percet.*`
    }
  }
};
