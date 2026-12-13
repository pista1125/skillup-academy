export default {
  id: 'S-A-25',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Kártyahúzás — szín',
      difficulty: 3,
      scenario: 'Egy magyar kártyacsomag 32 lapból áll, 4 szín, mindegyikből 8 lap. Egy lapot kihúzunk.',
      question: 'Mennyi a valószínűsége, hogy **piros** színű?',
      options: ['$\\tfrac{1}{8}$', '$\\tfrac{1}{4}$', '$\\tfrac{1}{2}$', '$\\tfrac{1}{32}$'],
      answer: '$\\tfrac{1}{4}$',
      keywords: ['valószínűség', 'kártya'],
      solution: `8 piros lap a 32 közül:

$$P = \\dfrac{8}{32} = \\dfrac{1}{4}$$

**A helyes válasz: $\\tfrac{1}{4}$.**`
    }
  }
};
