export default {
  id: 'M-T-49',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Kerekítés százasokra',
      difficulty: 3,
      scenario: 'Egy falunapon **2 684** látogató vett részt. Az újságban **százasokra kerekítve** írják meg a létszámot.',
      question: 'Mennyi a **2 684** százasokra kerekített értéke?',
      visual: {
        type: 'numberLine',
        min: 2600,
        max: 2700,
        divisions: 10,
        labelEvery: 5,
        points: [
          {
            x: 2684,
            label: '2 684'
          }
        ]
      },
      options: ['2 600 fő', '2 680 fő', '2 700 fő', '3 000 fő'],
      answer: '2 700 fő',
      keywords: ['kerekítés', 'százas', 'számegyenes'],
      solution: `A 2 684 a 2 600 és a 2 700 közé esik. Mivel a tízesek helyén **8** áll (ami 5 vagy nagyobb), felfelé kerekítünk.

Százasokra kerekítve: **2 700 fő**.`
    },
    6: {
      contentSub: '1.1.1',
      thinkingSub: '1.1',
      title: 'Kerekítés — százasokra',
      difficulty: 2,
      scenario: 'A fesztiválon **7 482** látogató vett részt.',
      question: 'Mennyi ez **százasokra** kerekítve?',
      visual: {
        type: 'formula',
        formula: '7482 ≈ ?',
        variables: [],
        example: {}
      },
      options: ['7400', '7480', '7500', '7000'],
      answer: '7500',
      keywords: ['kerekítés'],
      solution: 'A tízesek helyén 8 áll (≥5) → felfelé kerekítünk. $7482 \\approx \\mathbf{7500}$.'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Kerekítés századokra',
      difficulty: 1,
      scenario: 'Egy laboratóriumi mérleg **14,3862 g** tömeget mutatott.',
      question: 'Mennyi ez a tömeg **századokra** (két tizedesjegyre) kerekítve?',
      options: ['14,38 g', '14,39 g', '14,4 g', '14,386 g'],
      answer: '14,39 g',
      keywords: ['kerekítés', 'tizedestört', 'századok'],
      solution: `A századok helyén a **8**-as áll, az utána következő ezredjegy pedig **6**.

Mivel $6 \\ge 5$, felfelé kerekítünk:
$$14{,}3862 \\approx \\mathbf{14{,}39\\text{ g}}$$

*A 14,4 g tizedekre, a 14,386 g ezredekre kerekített érték.*`
    }
  }
};
