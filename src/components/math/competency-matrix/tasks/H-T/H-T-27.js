export default {
  id: 'H-T-27',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 4',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['3', '6', '9', '12', '15', '?']
      },
      options: ['17', '18', '19', '21'],
      answer: '18',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **+3**. Következő: **18**.'
    }
  }
};
