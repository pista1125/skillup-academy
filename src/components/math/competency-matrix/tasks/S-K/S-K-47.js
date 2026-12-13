export default {
  id: 'S-K-47',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Négyjegyű szám — szomszédos jegyek',
      difficulty: 7,
      scenario: 'Az $\\{1, 2, 3, 4, 5\\}$ jegyekből **négyjegyű**, **különböző** jegyekből álló számot képzünk.',
      question: 'Hány ilyen szám létezik?',
      options: ['60', '100', '120', '625'],
      answer: '120',
      keywords: ['variáció'],
      solution: `$$5 \\cdot 4 \\cdot 3 \\cdot 2 = \\mathbf{120}$$

**A helyes válasz: 120.**`
    }
  }
};
