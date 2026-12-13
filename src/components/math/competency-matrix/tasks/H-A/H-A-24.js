export default {
  id: 'H-A-24',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 5:8',
      difficulty: 4,
      scenario: 'A arány **5 : 8**. Ha A mennyiség 75...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '5 egység = 75',
            result: ''
          },
          {
            label: 'B',
            formula: '8 egység = ?',
            result: ''
          }
        ]
      },
      options: ['70', '120', '170', '240'],
      answer: '120',
      keywords: ['arányosság'],
      solution: '1 egység = $15$. 8 egység = **120**.'
    }
  }
};
