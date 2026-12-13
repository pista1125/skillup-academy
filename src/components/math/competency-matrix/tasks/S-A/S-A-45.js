export default {
  id: 'S-A-45',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Dobogósok',
      difficulty: 4,
      scenario: '**5 versenyző** közül az első három helyezést osztjuk ki (1., 2., 3.).',
      question: 'Hányféle dobogósorrend lehetséges?',
      options: ['10', '15', '60', '125'],
      answer: '60',
      keywords: ['variáció', 'sorrend'],
      solution: `Az 1. helyre 5, a 2.-ra 4, a 3.-ra 3 lehetőség:

$$5 \\cdot 4 \\cdot 3 = \\mathbf{60}$$

**A helyes válasz: 60.**`
    }
  }
};
