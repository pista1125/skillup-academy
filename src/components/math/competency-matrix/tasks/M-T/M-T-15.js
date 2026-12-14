export default {
  id: 'M-T-15',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Zárójeles számolás',
      difficulty: 3,
      scenario: 'Dóra egy zárójeles műveletsort írt fel a táblára.',
      question: 'Mennyi a műveletsor eredménye?',
      visual: {
        type: 'formula',
        formula: '20 + 4 · (9 − 3)'
      },
      options: ['38', '44', '53', '56'],
      answer: '44',
      keywords: ['műveleti sorrend', 'zárójel', 'szorzás'],
      solution: `Először a zárójelben lévő kivonást végezzük el, utána a szorzást, végül az összeadást:

1. 9 − 3 = **6**
2. 4 · 6 = **24**
3. 20 + 24 = **44**`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Műveletsor',
      difficulty: 3,
      scenario: 'A matek órán az alábbi kifejezés értékét kell kiszámolni.',
      question: 'Mi az értéke a $12 + 3 \\cdot (8 - 2)$ kifejezésnek?',
      visual: {
        type: 'formula',
        formula: '12 + 3 · (8 − 2)',
        variables: [
          {
            name: '()',
            desc: 'zárójel először'
          },
          {
            name: '·',
            desc: 'szorzás összeadás előtt'
          }
        ]
      },
      options: ['30', '36', '60', '90'],
      answer: '30',
      keywords: ['műveletsor', 'zárójel'],
      solution: `**Műveleti sorrend:**

1. **Zárójel:** $8 - 2 = 6$.
2. **Szorzás:** $3 \\cdot 6 = 18$.
3. **Összeadás:** $12 + 18 = 30$.

**A helyes válasz: 30.**`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Műveleti sorrend hatványokkal',
      difficulty: 4,
      scenario: 'Adott az alábbi számszerű kifejezés: $12 - 3^2 \\cdot 2 + (-4)^2$.',
      question: 'Mennyi a kifejezés értéke?',
      options: ['10', '−22', '22', '16'],
      answer: '10',
      keywords: ['műveleti sorrend', 'hatványozás', 'negatív számok'],
      solution: `A műveleti sorrend: először a hatványozás, majd a szorzás, végül az összeadás és kivonás balról jobbra.

1. Hatványozás: $3^2 = 9$ és $(-4)^2 = (-4) \\cdot (-4) = 16$.
2. Szorzás: $9 \\cdot 2 = 18$.
3. Kivonás és összeadás: $12 - 18 + 16 = -6 + 16 = \\mathbf{10}$.

*A −22 akkor jönne ki, ha a $(-4)^2$-t tévesen $-16$-nak számolnánk.*`
    }
  }
};
