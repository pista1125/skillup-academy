export default {
  id: 'S-T-37',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '4.6',
      thinkingSub: '1.6',
      title: 'Öltözködés — szorzási elv',
      difficulty: 2,
      scenario: 'Marinak **2 féle** pólója (piros, kék) és **3 féle** nadrágja (fekete, kék, fehér) van.',
      question: 'Hányféleképpen öltözhet fel?',
      options: ['2', '5', '6', '8'],
      answer: '6',
      keywords: ['kombinatorika', 'szorzási elv'],
      solution: `**Szorzási elv:** Minden pólóhoz 3 nadrág választható.

$$2 \\cdot 3 = \\mathbf{6}$$

**A helyes válasz: 6.**`
    }
  }
};
