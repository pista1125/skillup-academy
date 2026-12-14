export default {
  id: 'M-T-29',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Limonádé a kancsóban',
      difficulty: 2,
      scenario: 'Egy nagy kancsóban **3 liter** limonádé van.',
      question: 'Hány **deciliter** (dl) limonádé van a kancsóban?',
      visual: {
        type: 'formula',
        formula: '3 liter = ? dl',
        variables: [
          {
            name: '1 liter',
            desc: '10 dl'
          }
        ]
      },
      options: ['13 dl', '30 dl', '300 dl', '3 000 dl'],
      answer: '30 dl',
      keywords: ['mértékegység-átváltás', 'űrtartalom', 'liter', 'deciliter'],
      solution: `1 liter = 10 dl, ezért 3 liter:

3 · 10 = **30 dl**.`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Mértékegység: 2,4 L = ?',
      difficulty: 2,
      scenario: 'Váltsd át a megadott értéket!',
      question: 'Mennyi **2,4 L** átváltva?',
      visual: {
        type: 'formula',
        formula: '2,4 L = ?',
        variables: [],
        example: {}
      },
      options: ['24 mL', '240 mL', '2400 mL', '24 000 mL'],
      answer: '2400 mL',
      keywords: ['mértékegység-átváltás'],
      solution: '**2,4 L = 2400 mL.**'
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Esővízgyűjtő tartály — köbméter és liter',
      difficulty: 2,
      scenario: 'Egy kerti esővízgyűjtő hordóba egy zápor után **0,24 m³** víz gyűlt össze.',
      question: 'Hány **liter** víz van a hordóban?',
      visual: {
        type: 'cylinder',
        label: 'V = 0,24 m³'
      },
      options: ['2,4 liter', '24 liter', '240 liter', '2400 liter'],
      answer: '240 liter',
      keywords: ['mértékegység-átváltás', 'térfogat', 'űrtartalom', 'liter'],
      solution: `Tudjuk, hogy $1\\text{ m}^3 = 1000\\text{ dm}^3$ és $1\\text{ dm}^3 = 1\\text{ liter}$, tehát $1\\text{ m}^3 = 1000\\text{ liter}$.

$$0{,}24\\text{ m}^3 = 0{,}24 \\cdot 1000\\text{ liter} = \\mathbf{240\\text{ liter}}$$

*A 24 liter akkor jönne ki, ha 100-zal szoroznánk 1000 helyett (mint a területnél).*`
    }
  }
};
