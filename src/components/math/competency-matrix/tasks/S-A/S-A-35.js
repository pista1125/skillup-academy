export default {
  id: 'S-A-35',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Komplementer esemény',
      difficulty: 4,
      scenario: 'Egy zsákban **3 zöld** és **7 sárga** golyó van. Egyet húzunk.',
      question: 'Mennyi a valószínűsége, hogy **nem zöldet** húzunk?',
      options: ['$\\tfrac{3}{10}$', '$\\tfrac{1}{2}$', '$\\tfrac{7}{10}$', '$\\tfrac{4}{5}$'],
      answer: '$\\tfrac{7}{10}$',
      keywords: ['komplementer', 'valószínűség'],
      solution: `$P(\\text{nem zöld}) = \\dfrac{7}{10}$, mert 7 sárga a 10-ből.

Vagy komplementerrel: $1 - \\dfrac{3}{10} = \\dfrac{7}{10}$.

**A helyes válasz: $\\tfrac{7}{10}$.**`
    }
  }
};
