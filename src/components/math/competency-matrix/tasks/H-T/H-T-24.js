export default {
  id: 'H-T-24',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 1',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['2', '5', '8', '11', '14', '?']
      },
      options: ['16', '17', '18', '20'],
      answer: '17',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **+3**. Következő: **17**.'
    }
  }
};
