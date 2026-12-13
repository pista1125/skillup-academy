export default {
  id: 'S-A-26',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Számkártya — páros szám',
      difficulty: 3,
      scenario: 'Egy dobozban 1-től 10-ig terjedő számkártyák vannak, egy-egy darab.',
      question: 'Mennyi a valószínűsége, hogy a húzott szám **páros**?',
      options: ['$\\tfrac{1}{10}$', '$\\tfrac{2}{5}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{5}$'],
      answer: '$\\tfrac{1}{2}$',
      keywords: ['valószínűség', 'páros'],
      solution: `Kedvező: $2,4,6,8,10$ → 5. Összes: 10.

$$P = \\dfrac{5}{10} = \\dfrac{1}{2}$$

**A helyes válasz: $\\tfrac{1}{2}$.**`
    }
  }
};
