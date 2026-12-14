export default {
  id: 'H-T-26',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Visszaszámlálás tízesével',
      difficulty: 1,
      scenario: 'Egy társasjáték mezőin visszafelé haladunk ugyanazzal a szabállyal.',
      question: 'Melyik szám kerül a kérdőjel helyére?',
      visual: {
        type: 'sequence',
        elements: ['95', '85', '75', '65', '55', '?']
      },
      options: ['40', '45', '50', '60'],
      answer: '45',
      keywords: ['sorozat', 'visszaszámlálás', 'szabály'],
      solution: `Minden lépésben **10-zel kevesebb** lesz a szám: 95 − 10 = 85, 85 − 10 = 75.

Ezért a következő szám: 55 − 10 = **45**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 3',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['100', '90', '80', '70', '60', '?']
      },
      options: ['49', '50', '51', '53'],
      answer: '50',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **−10**. Következő: **50**.'
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Csökkenő számsorozat',
      difficulty: 1,
      scenario: 'Egy számsorozat tagjai egyenletesen csökkennek:',
      question: 'Melyik szám áll a kérdőjel helyén?',
      visual: {
        type: 'sequence',
        elements: [7, 3, '−1', '−5', '−9', '?']
      },
      options: ['−11', '−12', '−13', '−14'],
      answer: '−13',
      keywords: ['sorozat', 'számtani sorozat', 'negatív számok'],
      solution: `A szomszédos elemek különbsége állandóan $-4$:
$7 - 4 = 3$, $3 - 4 = -1$, $-1 - 4 = -5$, $-5 - 4 = -9$.

A következő elem: $-9 - 4 = \\mathbf{-13}$.

*Csapda: ha negatív számnál elrontjuk az irányt és $-9 + 4 = -5$-öt számolunk, visszafelé lépnénk.*`
    }
  }
};
