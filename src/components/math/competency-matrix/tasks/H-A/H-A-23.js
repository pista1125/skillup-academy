export default {
  id: 'H-A-23',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 2:7',
      difficulty: 4,
      scenario: 'A arány **2 : 7**. Ha A mennyiség 60...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '2 egység = 60',
            result: ''
          },
          {
            label: 'B',
            formula: '7 egység = ?',
            result: ''
          }
        ]
      },
      options: ['160', '210', '260', '420'],
      answer: '210',
      keywords: ['arányosság'],
      solution: '1 egység = $30$. 7 egység = **210**.'
    }
  }
};
