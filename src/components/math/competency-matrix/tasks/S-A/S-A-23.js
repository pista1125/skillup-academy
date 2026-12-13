export default {
  id: 'S-A-23',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Gólok száma — módusz',
      difficulty: 3,
      scenario: 'Egy focicsapat nyolc meccsen rúgott góljai: $2, 1, 3, 2, 0, 2, 1, 4$.',
      question: 'Mennyi a **módusz**?',
      options: ['0', '1', '2', '3'],
      answer: '2',
      keywords: ['módusz', 'gyakoriság'],
      solution: `Gyakoriságok: 0 → 1-szer, 1 → 2-szer, 2 → **3-szor**, 3 → 1-szer, 4 → 1-szer.

**A leggyakoribb érték: 2.**

**A helyes válasz: 2.**`
    }
  }
};
