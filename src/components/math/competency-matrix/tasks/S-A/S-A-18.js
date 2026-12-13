export default {
  id: 'S-A-18',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Dobozból golyóhúzás',
      difficulty: 3,
      scenario: 'Egy dobozban **4 piros** és **6 kék** golyó van. Egyet húzunk.',
      question: 'Mennyi a valószínűsége, hogy **piros**?',
      options: ['$\\tfrac{1}{5}$', '$\\tfrac{2}{5}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{5}$'],
      answer: '$\\tfrac{2}{5}$',
      keywords: ['valószínűség', 'klasszikus'],
      solution: `Összes: $4+6 = 10$. Kedvező: $4$ piros.

$$P = \\dfrac{4}{10} = \\dfrac{2}{5}$$

**A helyes válasz: $\\tfrac{2}{5}$.**`
    }
  }
};
