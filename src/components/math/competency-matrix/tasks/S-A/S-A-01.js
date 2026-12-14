export default {
  id: 'S-A-01',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Nyári olvasás — átlag',
      difficulty: 4,
      scenario: 'Öt barát összeszámolta, hány könyvet olvasott el a nyári szünetben. Az eredményt a pontdiagram mutatja (egy kék pont egy gyereket jelent).',
      question: 'Átlagosan hány könyvet olvasott el egy gyerek?',
      visual: {
        type: 'dotPlot',
        values: [2, 3, 4, 4, 7],
        xMin: 1,
        xMax: 8,
        label: 'Elolvasott könyvek száma'
      },
      options: ['3 könyvet', '4 könyvet', '5 könyvet', '6 könyvet'],
      answer: '4 könyvet',
      keywords: ['átlag', 'pontdiagram', 'összegzés'],
      solution: `Olvassuk le az 5 gyerek adatait a pontdiagramról: 2, 3, 4, 4 és 7 könyv.

1. Összesen elolvasott könyvek: 2 + 3 + 4 + 4 + 7 = **20 könyv**.
2. Osszuk el az 5 gyerek között egyenlően: 20 : 5 = **4 könyv**.

*Vigyázz: ha csak a különböző számokat adnád össze (2 + 3 + 4 + 7), elfelejtenéd, hogy ketten is 4 könyvet olvastak!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Dolgozatok átlaga',
      difficulty: 4,
      scenario: 'Zsófi öt matematikadolgozatot írt. A kapott jegyei az alábbi pontdiagramon láthatók.',
      question: 'Mennyi Zsófi jegyeinek **átlaga**?',
      visual: {
        type: 'dotPlot',
        xLabel: 'Jegy',
        xMin: 1,
        xMax: 5,
        dots: [
          {
            x: 3,
            count: 1
          },
          {
            x: 4,
            count: 2
          },
          {
            x: 5,
            count: 2
          }
        ]
      },
      options: ['3,8', '4,0', '4,2', '4,5'],
      answer: '4,2',
      keywords: ['átlag', 'számtani közép'],
      solution: `**Számtani átlag:**

A jegyek: $3, 4, 4, 5, 5$.

$$\\bar{x} = \\dfrac{3+4+4+5+5}{5} = \\dfrac{21}{5} = \\mathbf{4{,}2}$$

**A helyes válasz: 4,2.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Fizikadolgozatok súlyozott átlaga',
      difficulty: 4,
      scenario: 'A 8.B osztály **20 tanulója** fizikadolgozatot írt. A pontdiagram minden pontja egy-egy tanuló érdemjegyét mutatja.',
      question: 'Mennyi az osztály fizikadolgozatainak átlaga?',
      visual: {
        type: 'dotPlot',
        dots: [
          {
            x: 1,
            count: 1
          },
          {
            x: 2,
            count: 3
          },
          {
            x: 3,
            count: 5
          },
          {
            x: 4,
            count: 7
          },
          {
            x: 5,
            count: 4
          }
        ],
        xMin: 1,
        xMax: 5,
        label: 'Fizikadolgozat érdemjegyei (fő)'
      },
      options: ['3,00', '3,45', '3,50', '3,60'],
      answer: '3,50',
      keywords: ['súlyozott átlag', 'pontdiagram', 'gyakoriság'],
      solution: `Összeadjuk az érdemjegyeket a gyakoriságukkal megszorozva:
$$1 \\cdot 1 + 2 \\cdot 3 + 3 \\cdot 5 + 4 \\cdot 7 + 5 \\cdot 4 = 1 + 6 + 15 + 28 + 20 = 70$$

A tanulók száma $1 + 3 + 5 + 7 + 4 = 20$, így az átlag:
$$\\frac{70}{20} = \\mathbf{3{,}50}$$

*A 3,00 a lehetséges jegyek (1, 2, 3, 4, 5) súlyozatlan átlaga — a gyakoriságokat kötelező figyelembe venni!*`
    }
  }
};
