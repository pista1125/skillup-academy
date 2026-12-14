export default {
  id: 'S-A-31',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '2.4',
      title: 'Matekdolgozat jegyei',
      difficulty: 3,
      scenario: 'Az oszlopdiagram a 4.a osztály legutóbbi matekdolgozatának osztályzatait mutatja.',
      question: 'Mennyivel többen kaptak **4-est vagy 5-öst**, mint 2-est vagy 3-ast?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: '2-es',
            value: 2,
            color: '#f59e0b'
          },
          {
            label: '3-as',
            value: 5,
            color: '#3b82f6'
          },
          {
            label: '4-es',
            value: 9,
            color: '#10b981'
          },
          {
            label: '5-ös',
            value: 8,
            color: '#16a34a'
          }
        ],
        xLabel: 'Osztályzat',
        yLabel: 'Tanulók száma (fő)',
        yMax: 10
      },
      options: ['7 tanulóval', '9 tanulóval', '10 tanulóval', '17 tanulóval'],
      answer: '10 tanulóval',
      keywords: ['oszlopdiagram', 'összehasonlítás', 'különbség'],
      solution: `1. A 4-est vagy 5-öst kapott tanulók száma:
9 + 8 = 17 tanuló.

2. A 2-est vagy 3-ast kapott tanulók száma:
2 + 5 = 7 tanuló.

3. A különbség: 17 − 7 = **10 tanulóval** többen.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Osztály átlagjegy',
      difficulty: 4,
      scenario: 'A 20 fős osztály történelemdolgozatának jegyeloszlása az alábbi oszlopdiagramon látható.',
      question: 'Mennyi az **átlagjegy**?',
      visual: {
        type: 'barChart',
        xLabel: 'Jegy',
        yLabel: 'Tanulók',
        yMin: 0,
        yMax: 10,
        bars: [
          {
            label: '2',
            value: 2,
            color: '#ef4444'
          },
          {
            label: '3',
            value: 5,
            color: '#f97316'
          },
          {
            label: '4',
            value: 8,
            color: '#eab308'
          },
          {
            label: '5',
            value: 5,
            color: '#22c55e'
          }
        ]
      },
      options: ['3,6', '3,8', '3,9', '4,2'],
      answer: '3,8',
      keywords: ['súlyozott átlag'],
      solution: `$$\\bar{x} = \\dfrac{2 \\cdot 2 + 3 \\cdot 5 + 4 \\cdot 8 + 5 \\cdot 5}{20} = \\dfrac{4+15+32+25}{20} = \\dfrac{76}{20} = \\mathbf{3{,}8}$$

**A helyes válasz: 3,8.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Akadályverseny — két osztály összehasonlítása',
      difficulty: 5,
      scenario: 'Az iskolai akadályverseny 4 állomásán a 8.a és a 8.b osztály által szerzett pontszámokat a csoportosított oszlopdiagram mutatja (állomásonként legfeljebb 20 pont volt szerezhető).',
      question: 'Mennyivel nagyobb a 8.b osztály állomásonkénti átlagpontszáma a 8.a osztályénál?',
      visual: {
        type: 'groupedBar',
        categories: ['Ügyességi', 'Logikai', 'Kísérleti', 'Kreatív'],
        series: [
          {
            name: '8.a',
            color: '#2563eb',
            values: [13, 18, 11, 16]
          },
          {
            name: '8.b',
            color: '#f59e0b',
            values: [17, 14, 19, 15]
          }
        ],
        yMax: 20,
        yLabel: 'Pontszám'
      },
      options: ['1,5 pont', '1,75 pont', '2,25 pont', '7 pont'],
      answer: '1,75 pont',
      keywords: ['csoportosított oszlopdiagram', 'átlag', 'összehasonlítás'],
      solution: `Számítsuk ki mindkét osztály összpontszámát és átlagát:

- **8.a:** $13 + 18 + 11 + 16 = 58$ pont $\\Rightarrow$ átlag: $58 : 4 = 14{,}5$ pont.
- **8.b:** $17 + 14 + 19 + 15 = 65$ pont $\\Rightarrow$ átlag: $65 : 4 = 16{,}25$ pont.

A két átlag különbsége:

$$16{,}25 - 14{,}5 = \\mathbf{1{,}75} \\text{ pont}$$

*(Gyorsabban: az összpontszámok különbsége $65 - 58 = 7$ pont, ezt 4-gyel osztva $7 : 4 = 1{,}75$ pont. A 7 pont az összkülönbség, nem az átlagoké.)*`
    }
  }
};
