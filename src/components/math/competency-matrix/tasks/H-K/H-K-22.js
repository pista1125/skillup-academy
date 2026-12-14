export default {
  id: 'H-K-22',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Palacsintasütés osztálybulira',
      difficulty: 4,
      scenario: 'A palacsintarecept **4 főre** szól. Az osztálybulira **12 főre** sütnek palacsintát, de otthon csak **250 g** liszt van.',
      question: 'Hány **gramm lisztet** kell még vásárolni?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 12,
        highlight: 'Liszt',
        ingredients: [
          {
            name: 'Liszt',
            amount: 200,
            unit: 'g'
          },
          {
            name: 'Tej',
            amount: 3,
            unit: 'dl'
          },
          {
            name: 'Tojás',
            amount: 2,
            unit: 'db'
          }
        ]
      },
      options: ['150 g', '350 g', '450 g', '600 g'],
      answer: '350 g',
      keywords: ['recept', 'arányosság', 'többlépéses számítás'],
      solution: `Először számoljuk ki, hányszorosára kell növelni a receptet!
12 : 4 = **3-szoros** adagra van szükség.

Ennyi liszt kell összesen:
3 · 200 g = **600 g** liszt.

Mivel otthon már van 250 g, még ennyit kell venni:
600 − 250 = **350 g** lisztet.

*Vigyázz: a 600 g az összes szükséges liszt — ne felejtsd el levonni belőle az otthon meglévő 250 g-ot!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Autó sebessége × fogyasztás',
      difficulty: 6,
      scenario: 'A pontdiagram egy autó sebességét (km/h) és a 100 km-re vetített fogyasztását (L) mutatja.',
      question: 'Milyen **összefüggés** látható?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Sebesség (km/h)',
        yLabel: 'L/100 km',
        xMin: 40,
        xMax: 160,
        yMin: 4,
        yMax: 14,
        points: [
          {
            x: 50,
            y: 6.5
          },
          {
            x: 70,
            y: 5.8
          },
          {
            x: 90,
            y: 5.6
          },
          {
            x: 110,
            y: 6.2
          },
          {
            x: 130,
            y: 8
          },
          {
            x: 150,
            y: 11
          }
        ]
      },
      options: ['U-alakú: 90 km/h körül minimum', 'Mindig csökken', 'Mindig nő', 'Nincs kapcsolat'],
      answer: 'U-alakú: 90 km/h körül minimum',
      keywords: ['pontdiagram', 'nem lineáris'],
      solution: 'A fogyasztás **90 km/h körül minimum**; kisebb és nagyobb sebességnél is nő.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '3.5',
      title: 'Sebesség és üzemanyag-költség',
      difficulty: 5,
      scenario: 'Egy személyautó 100 km-re vetített üzemanyag-fogyasztását (liter) mérték különböző állandó sebességeknél (lásd a grafikont). Az autóval egy **250 km**-es utat tesznek meg, az üzemanyag ára **600 Ft/liter**.',
      question: 'Mennyivel kerül többe az üzemanyag, ha 130 km/h-val haladnak, mintha 90 km/h-val mennének?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Fogyasztás (L / 100 km)',
            color: '#2563eb',
            points: [
              {
                x: '50',
                y: 6
              },
              {
                x: '70',
                y: 5.2
              },
              {
                x: '90',
                y: 5.5
              },
              {
                x: '110',
                y: 6.6
              },
              {
                x: '130',
                y: 8.2
              }
            ]
          }
        ],
        xLabel: 'Sebesség (km/h)',
        yLabel: 'Fogyasztás (L / 100 km)',
        yMin: 0,
        yMax: 10
      },
      options: ['1 620 Ft', '3 240 Ft', '4 050 Ft', '4 500 Ft'],
      answer: '4 050 Ft',
      keywords: ['grafikon leolvasása', 'fogyasztás', 'költségszámítás'],
      solution: `**1. Leolvasás a grafikonról (100 km-re):**
- $90\\text{ km/h}$-nál: $5{,}5\\text{ L}$,
- $130\\text{ km/h}$-nál: $8{,}2\\text{ L}$.

A különbség 100 km-en: $8{,}2 - 5{,}5 = 2{,}7\\text{ L}$.

**2. Különbség 250 km-en:**
$$2{,}7 \\cdot 2{,}5 = 6{,}75\\text{ L}.$$

**3. Költségkülönbség:**
$$6{,}75 \\cdot 600 = \\mathbf{4\\,050\\text{ Ft}}.$$

*Az 1 620 Ft csak 100 km-re számolt többletköltség ($2{,}7 \\cdot 600$), a 3 240 Ft pedig 200 km-re vonatkozik.*`
    }
  }
};
