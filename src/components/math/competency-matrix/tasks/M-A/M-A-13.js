export default {
  id: 'M-A-13',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Múzeumi belépőjegyek',
      difficulty: 4,
      scenario: 'A múzeumba a gyerekjegy **300 Ft**, a felnőttjegy **500 Ft**. A 4.a osztályból **24 gyerek** és **3 felnőtt** kísérő megy kirándulni.',
      question: 'Hány forintba kerülnek a belépőjegyek összesen?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Gyerekek',
            count: 24,
            unit: 'fő',
            color: '#dbeafe'
          },
          {
            label: 'Felnőtt kísérők',
            count: 3,
            unit: 'fő',
            color: '#dcfce7'
          }
        ]
      },
      options: ['7 200 Ft', '8 100 Ft', '8 700 Ft', '9 600 Ft'],
      answer: '8 700 Ft',
      keywords: ['műveletsor', 'szorzás', 'összeadás'],
      solution: `Számoljuk ki külön a gyerek- és a felnőttjegyek árát!

- Gyerekjegyek: 24 · 300 = **7 200 Ft**.
- Felnőttjegyek: 3 · 500 = **1 500 Ft**.

Összesen: 7 200 + 1 500 = **8 700 Ft**.`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Osztály kirándulása',
      difficulty: 4,
      scenario: 'A **6.a** osztályban **25 diák** van. Egy kiránduláson **60%**-uk vett részt.',
      question: 'Hány diák ment el a kirándulásra?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Osztálylétszám',
            count: 25,
            unit: 'fő',
            color: '#dbeafe'
          },
          {
            label: 'Résztvevő',
            count: '60%',
            color: '#fde68a'
          }
        ]
      },
      options: ['10 fő', '12 fő', '15 fő', '18 fő'],
      answer: '15 fő',
      keywords: ['százalékszámítás'],
      solution: `**Százalékérték:**

$$25 \\cdot \\dfrac{60}{100} = 25 \\cdot 0{,}6 = 15\\ \\text{fő}.$$

**A helyes válasz: 15 fő.**`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '2.4',
      title: 'Kosárlabda-mérkőzés labdabirtoklása',
      difficulty: 5,
      scenario: 'Egy **40 perces** kosárlabda-mérkőzés két félideje egyaránt 20 percig tart. Az ábra a két csapat százalékos labdabirtoklását mutatja az első és a második félidőben.',
      question: 'Összesen hány percig volt a labda a **hazai csapatnál** a teljes mérkőzés során?',
      visual: {
        type: 'groupedBar',
        categories: ['1. félidő (20 perc)', '2. félidő (20 perc)'],
        series: [
          {
            name: 'Hazai (%)',
            values: [60, 45],
            color: '#2563eb'
          },
          {
            name: 'Vendég (%)',
            values: [40, 55],
            color: '#f59e0b'
          }
        ],
        yMax: 100,
        yLabel: 'Százalék (%)'
      },
      options: ['19 perc', '21 perc', '22 perc', '24 perc'],
      answer: '21 perc',
      keywords: ['százalékérték', 'oszlopdiagram', 'időszámítás'],
      solution: `Számoljuk ki a hazai csapat labdabirtoklását félidőnként:
- **1. félidő (20 perc, 60%):** $20 \\cdot 0{,}60 = 12$ perc.
- **2. félidő (20 perc, 45%):** $20 \\cdot 0{,}45 = 9$ perc.

**Összesen:** $12 + 9 = \\mathbf{21}$ perc.

*A 19 perc a vendégcsapat teljes labdabirtoklása ($8 + 11 = 19$ perc), a 24 perc pedig akkor adódna, ha a 60%-ot a teljes 40 percre számolnánk.*`
    }
  }
};
