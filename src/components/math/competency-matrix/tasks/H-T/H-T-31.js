export default {
  id: 'H-T-31',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 8',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['5', '15', '45', '135', '405', '?']
      },
      options: ['1214', '1215', '1216', '1218'],
      answer: '1215',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **×3**. Következő: **1215**.'
    }
  }
};
