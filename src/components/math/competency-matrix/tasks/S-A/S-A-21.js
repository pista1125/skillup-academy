export default {
  id: 'S-A-21',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Hiányzó jegy meghatározása',
      difficulty: 5,
      scenario: 'Zsuzsi 4 dolgozatot írt: $3, 4, 5, 3$. Az ötödikkel az **átlaga pontosan 4** lett.',
      question: 'Mekkora volt az ötödik jegye?',
      options: ['3', '4', '5', '6'],
      answer: '5',
      keywords: ['átlag', 'ismeretlen'],
      solution: `$$\\dfrac{3+4+5+3+x}{5} = 4 \\;\\Rightarrow\\; 15 + x = 20 \\;\\Rightarrow\\; x = 5$$

**A helyes válasz: 5.**`
    }
  }
};
