export default {
  id: 'M-T-30',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '1.3',
      title: 'Hetesével ugrálva',
      difficulty: 1,
      scenario: 'Az alábbi kártyákon a **7 többszörösei** következnek egymás után sorrendben.',
      question: 'Melyik szám kerül a kérdőjel helyére?',
      visual: {
        type: 'sequence',
        elements: [7, 14, 21, 28, '?']
      },
      options: ['32', '34', '35', '36'],
      answer: '35',
      keywords: ['többszörös', 'számsorozat', 'szorzótábla'],
      solution: `A számok minden lépésben 7-tel nőnek (7 · 1, 7 · 2, 7 · 3, 7 · 4, ...).

A következő szám: 28 + 7 = **35** (vagyis 7 · 5).`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '1.3',
      title: 'Sorozat — következő tag',
      difficulty: 2,
      scenario: 'Az alábbi számsorozat szabályát kell felismerned.',
      question: 'Mi a **következő** szám: $3, 7, 11, 15, ?$',
      visual: {
        type: 'sequence',
        items: [3, 7, 11, 15, '?'],
        rule: '+4'
      },
      options: ['17', '18', '19', '20'],
      answer: '19',
      keywords: ['sorozat', 'szabályszerűség'],
      solution: 'Minden lépésben **+4**-et adunk. $15 + 4 = \\mathbf{19}$.'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Műveleti sorrend negatív számokkal',
      difficulty: 3,
      scenario: 'Számítsd ki az alábbi kifejezés értékét: $(-3)^2 - 4 \\cdot (-5)$.',
      question: 'Mennyi a műveletsor eredménye?',
      options: ['−29', '−11', '11', '29'],
      answer: '29',
      keywords: ['műveleti sorrend', 'hatványozás', 'negatív számok'],
      solution: `Először a hatványozást és a szorzást végezzük el, majd a kivonást:
- $(-3)^2 = (-3) \\cdot (-3) = 9$
- $4 \\cdot (-5) = -20$
- $9 - (-20) = 9 + 20 = \\mathbf{29}$

*A −11 akkor jönne ki, ha 9 − 20-at számolnánk; a −29 pedig akkor, ha a $(-3)^2$-et hibásan −9-nek vennénk.*`
    }
  }
};
