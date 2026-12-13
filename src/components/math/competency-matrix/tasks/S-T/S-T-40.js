export default {
  id: 'S-T-40',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '1.6',
      title: 'Énekkari próba — részvétel',
      difficulty: 2,
      scenario: 'Az énekkar 20 tagja közül a keddi próbára **15-en** mentek el. Véletlenszerűen kiválasztunk egy tagot.',
      question: 'Mennyi a valószínűsége, hogy a kiválasztott tag **elment** a próbára?',
      options: ['$\\tfrac{1}{4}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{4}$', '$\\tfrac{4}{5}$'],
      answer: '$\\tfrac{3}{4}$',
      keywords: ['valószínűség', 'klasszikus', 'arány'],
      solution: `**Kedvező:** 15 tag.

**Összes:** 20 tag.

$$P = \\dfrac{15}{20} = \\dfrac{3}{4}$$

**A helyes válasz: $\\tfrac{3}{4}$.**`
    }
  }
};
