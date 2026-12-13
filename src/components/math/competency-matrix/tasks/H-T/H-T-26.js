export default {
  id: 'H-T-26',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 3',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['100', '90', '80', '70', '60', '?']
      },
      options: ['49', '50', '51', '53'],
      answer: '50',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **−10**. Következő: **50**.'
    }
  }
};
