export default {
  id: 'S-K-49',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Kirándulás útvonalterv',
      difficulty: 6,
      scenario: 'Egy kirándulás: Város → Hegy → Tó → Erdő. A szakaszok között **2, 3, 4** lehetőség van.',
      question: 'Hány különböző teljes útvonal létezik?',
      options: ['9', '12', '24', '36'],
      answer: '24',
      keywords: ['szorzási elv', 'utak'],
      solution: `$$2 \\cdot 3 \\cdot 4 = \\mathbf{24}$$

**A helyes válasz: 24.**`
    }
  }
};
