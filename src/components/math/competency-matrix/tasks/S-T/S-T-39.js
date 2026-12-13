export default {
  id: 'S-T-39',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '1.6',
      title: 'Úszóverseny — sorsolt pálya',
      difficulty: 2,
      scenario: 'Egy úszóversenyen **8 pálya** van, melyeket véletlenszerűen sorsolnak ki. A **középső pályák** a **4.** és az **5.** pálya.',
      question: 'Mennyi a valószínűsége, hogy egy versenyző **középső pályát** kap?',
      options: ['$\\tfrac{1}{8}$', '$\\tfrac{1}{4}$', '$\\tfrac{3}{8}$', '$\\tfrac{1}{2}$'],
      answer: '$\\tfrac{1}{4}$',
      keywords: ['valószínűség', 'klasszikus'],
      solution: `**Kedvező:** 2 (a 4. és 5. pálya).

**Összes:** 8 pálya.

$$P = \\dfrac{2}{8} = \\dfrac{1}{4}$$

**A helyes válasz: $\\tfrac{1}{4}$.**`
    }
  }
};
