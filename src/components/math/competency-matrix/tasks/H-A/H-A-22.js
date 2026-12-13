export default {
  id: 'H-A-22',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 3:5',
      difficulty: 4,
      scenario: 'A arány **3 : 5**. Ha A mennyiség 120...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '3 egység = 120',
            result: ''
          },
          {
            label: 'B',
            formula: '5 egység = ?',
            result: ''
          }
        ]
      },
      options: ['150', '200', '250', '400'],
      answer: '200',
      keywords: ['arányosság'],
      solution: '1 egység = $40$. 5 egység = **200**.'
    }
  }
};
