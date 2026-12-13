export default {
  id: 'H-T-28',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 5',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['1', '4', '9', '16', '25', '?']
      },
      options: ['35', '36', '37', '39'],
      answer: '36',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **négyzetek**. Következő: **36**.'
    }
  }
};
