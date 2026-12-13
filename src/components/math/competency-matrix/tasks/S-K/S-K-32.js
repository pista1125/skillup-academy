export default {
  id: 'S-K-32',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Osztály — véletlen tanuló',
      difficulty: 6,
      scenario: 'A 6.a osztályban **15 fiú** és **10 lány** van. A fiúk közül **6 visel** szemüveget, a lányok közül **4**. Egy tanulót véletlenszerűen kiválasztunk.',
      question: 'Mennyi a valószínűsége, hogy a kiválasztott **szemüveges lány**?',
      options: ['$\\tfrac{4}{25}$', '$\\tfrac{4}{10}$', '$\\tfrac{1}{5}$', '$\\tfrac{10}{25}$'],
      answer: '$\\tfrac{4}{25}$',
      keywords: ['valószínűség', 'kétszeres feltétel'],
      solution: `**Összes tanuló:** $15 + 10 = 25$. **Szemüveges lány:** 4.

$$P = \\dfrac{4}{25}$$

**A helyes válasz: $\\tfrac{4}{25}$.**`
    }
  }
};
