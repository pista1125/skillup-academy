export default {
  id: 'S-A-17',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Dobókocka — nagyobb, mint 4',
      difficulty: 3,
      scenario: 'Szabályos dobókockával dobunk.',
      question: 'Mennyi a valószínűsége, hogy **4-nél nagyobbat** dobunk?',
      options: ['$\\tfrac{1}{6}$', '$\\tfrac{1}{3}$', '$\\tfrac{1}{2}$', '$\\tfrac{2}{3}$'],
      answer: '$\\tfrac{1}{3}$',
      keywords: ['valószínűség', 'klasszikus'],
      solution: `Kedvező: $5, 6$ → **2 kedvező**. Összes: **6**.

$$P = \\dfrac{2}{6} = \\dfrac{1}{3}$$

**A helyes válasz: $\\tfrac{1}{3}$.**`
    }
  }
};
