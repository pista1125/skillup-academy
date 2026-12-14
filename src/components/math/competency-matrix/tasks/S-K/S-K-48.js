export default {
  id: 'S-K-48',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Déli hőmérséklet — eltérés az átlagtól',
      difficulty: 4,
      scenario: 'Öt napon át megmérték a déli hőmérsékletet az iskola udvarán. Az adatokat a vonaldiagram mutatja.',
      question: 'Hány fokkal volt **melegebb** a legmelegebb nap az 5 nap **átlagánál**?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Hőmérséklet',
            color: '#ef4444',
            points: [
              {
                x: 'Hétfő',
                y: 14
              },
              {
                x: 'Kedd',
                y: 16
              },
              {
                x: 'Szerda',
                y: 20
              },
              {
                x: 'Csütörtök',
                y: 18
              },
              {
                x: 'Péntek',
                y: 12
              }
            ]
          }
        ],
        xLabel: 'Nap',
        yLabel: 'Hőmérséklet (°C)',
        yMin: 0,
        yMax: 25
      },
      options: ['2 °C-kal', '4 °C-kal', '6 °C-kal', '8 °C-kal'],
      answer: '4 °C-kal',
      keywords: ['vonaldiagram', 'átlag', 'különbség'],
      solution: `Számoljuk ki az 5 nap átlaghőmérsékletét:
- Összeg: 14 + 16 + 20 + 18 + 12 = **80 °C**
- Átlag: 80 : 5 = **16 °C**

A legmelegebb nap szerda volt **20 °C**-kal.
Az eltérés az átlagtól: 20 − 16 = **4 °C-kal** melegebb.

*Vigyázz: a 8 °C a legmelegebb és a leghidegebb nap különbsége (20 − 12), nem az átlagtól való eltérés!*`
    },
    6: {
      contentSub: '4.4',
      thinkingSub: '3.2',
      title: 'Csoportosított diagram — elemzés',
      difficulty: 6,
      scenario: 'A diagram a **fiúk és lányok** kedvenc sportját mutatja.',
      question: 'Melyik sportot **a fiúk és lányok is közel ugyanannyian** választották?',
      visual: {
        type: 'groupedBar',
        categories: ['Foci', 'Kosár', 'Úszás', 'Tánc'],
        yMax: 15,
        yLabel: 'Tanulók',
        series: [
          {
            name: 'Fiúk',
            color: '#2563eb',
            values: [12, 8, 5, 1]
          },
          {
            name: 'Lányok',
            color: '#ec4899',
            values: [3, 7, 5, 10]
          }
        ]
      },
      options: ['Foci', 'Kosár', 'Úszás', 'Tánc'],
      answer: 'Úszás',
      keywords: ['diagram', 'összehasonlítás'],
      solution: `A **Úszás** oszlopoknál a fiúk és lányok is **5–5** tanulót jelölnek — **egyenlő**.

A többinél jelentős eltérés van.

**A helyes válasz: Úszás.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.1',
      title: 'Kiugró érték hatása az átlagra és mediánra',
      difficulty: 5,
      scenario: 'A pontdiagram egy 9 fős informatikaszakkör tagjainak heti gyakorlási idejét mutatja (órában). A szakkör egyik tagja kiugróan sokat, **15 órát** gyakorol hetente, a többiek 2 és 5 óra között.',
      question: 'Hogyan változik a csoport **átlaga** és **mediánja**, ha a 15 órát gyakorló tanuló elhagyja a szakkört?',
      visual: {
        type: 'dotPlot',
        values: [2, 3, 3, 4, 4, 4, 5, 5, 15],
        xMin: 1,
        xMax: 16,
        label: 'Heti gyakorlási idő (óra)'
      },
      options: [
        'Az átlag 1,25 órával csökken (3,75 órára), a medián változatlanul 4 óra marad.',
        'Az átlag és a medián is 1 órával csökken.',
        'Az átlag 3,75 órára csökken, a medián 3,5 órára csökken.',
        'Az átlag 4 órára csökken, a medián változatlan marad.'
      ],
      answer: 'Az átlag 1,25 órával csökken (3,75 órára), a medián változatlanul 4 óra marad.',
      keywords: ['pontdiagram', 'kiugró érték', 'átlag', 'medián'],
      solution: `**Eredetileg (9 fő):** $2,\\ 3,\\ 3,\\ 4,\\ \\mathbf{4},\\ 4,\\ 5,\\ 5,\\ 15$.
- Összeg: $45$ óra, **átlag:** $\\frac{45}{9} = 5$ óra.
- **Medián** ($5.$ elem): $4$ óra.

**A 15 órás adat elhagyása után (8 fő):** $2,\\ 3,\\ 3,\\ \\mathbf{4},\\ \\mathbf{4},\\ 4,\\ 5,\\ 5$.
- Összeg: $45 - 15 = 30$ óra, **új átlag:** $\\frac{30}{8} = 3{,}75$ óra (csökkenés: $5 - 3{,}75 = \\mathbf{1{,}25}$ óra).
- **Új medián** (a $4.$ és $5.$ elem átlaga): $\\frac{4 + 4}{2} = \\mathbf{4}$ óra (változatlan).

*A kiugró érték erősen elhúzza az átlagot, míg a medián érzéketlen rá.*`
    }
  }
};
