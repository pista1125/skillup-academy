export default {
  id: 'H-T-29',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 6',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['7', '14', '21', '28', '35', '?']
      },
      options: ['41', '42', '43', '45'],
      answer: '42',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **+7**. Következő: **42**.'
    }
  }
};
