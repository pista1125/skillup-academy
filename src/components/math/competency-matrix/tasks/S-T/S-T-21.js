export default {
  id: 'S-T-21',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Nyári mesekönyvek — pontdiagram',
      difficulty: 2,
      scenario: 'A pontdiagramon minden kék pont egy gyereket jelöl. Az alsó szám azt mutatja, hány mesekönyvet olvasott el a nyáron.',
      question: 'Hány gyerek olvasott el **3-nál több** mesekönyvet?',
      visual: {
        type: 'dotPlot',
        label: 'Elolvasott mesekönyvek száma',
        xMin: 1,
        xMax: 5,
        dots: [
          {
            x: 1,
            count: 2
          },
          {
            x: 2,
            count: 4
          },
          {
            x: 3,
            count: 5
          },
          {
            x: 4,
            count: 3
          },
          {
            x: 5,
            count: 1
          }
        ]
      },
      options: ['3 gyerek', '4 gyerek', '5 gyerek', '9 gyerek'],
      answer: '4 gyerek',
      keywords: ['pontdiagram', 'leolvasás', 'összeszámlálás'],
      solution: `A 3-nál több könyv azt jelenti, hogy **4** vagy **5** könyvet olvasott el:
- 4 könyv: **3 pont**
- 5 könyv: **1 pont**

Összesen: 3 + 1 = **4 gyerek** olvasott el 3-nál több mesekönyvet.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Bélyeggyűjtemény — pontdiagram',
      difficulty: 2,
      scenario: 'Nyolc barát feljegyezte, hány külföldi bélyegük van a gyűjteményükben. A pontdiagramon minden pont egy gyűjtőt jelöl.',
      question: 'Hány gyűjtőnek van pontosan **4 bélyege**?',
      visual: {
        type: 'dotPlot',
        xLabel: 'Bélyegek száma',
        xMin: 1,
        xMax: 7,
        dots: [
          {
            x: 1,
            count: 1
          },
          {
            x: 2,
            count: 1
          },
          {
            x: 3,
            count: 2
          },
          {
            x: 4,
            count: 3
          },
          {
            x: 5,
            count: 0
          },
          {
            x: 6,
            count: 1
          }
        ]
      },
      options: ['1', '2', '3', '4'],
      answer: '3',
      keywords: ['pontdiagram', 'gyakoriság'],
      solution: `A pontdiagramon a **4-es érték** fölött **3 pont** látható.

**A helyes válasz: 3.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Nyáron olvasott könyvek — pontdiagram átlaga',
      difficulty: 3,
      scenario: 'A pontdiagram azt mutatja, hány könyvet olvastak el a nyári szünetben egy 10 fős olvasókör tagjai (egy pont egy tanulót jelöl).',
      question: 'Átlagosan hány könyvet olvasott el egy szakköri tag a nyáron?',
      visual: {
        type: 'dotPlot',
        values: [1, 2, 2, 3, 3, 3, 4, 4, 6, 7],
        xMin: 1,
        xMax: 7,
        label: 'Elolvasott könyvek száma (db)'
      },
      options: ['3', '3,5', '4', '4,5'],
      answer: '3,5',
      keywords: ['pontdiagram', 'számtani átlag'],
      solution: `Olvassuk le a 10 adatot és adjuk össze őket:

$$1 + 2 \\cdot 2 + 3 \\cdot 3 + 2 \\cdot 4 + 6 + 7 = 1 + 4 + 9 + 8 + 6 + 7 = 35.$$

A 10 tanulóra jutó átlag:

$$\\frac{35}{10} = \\mathbf{3{,}5}\\text{ könyv}.$$

*A 3 a módusz és a medián értéke, nem a számtani átlag.*`
    }
  }
};
