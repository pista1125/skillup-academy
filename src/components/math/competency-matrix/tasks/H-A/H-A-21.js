export default {
  id: 'H-A-21',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 4:6',
      difficulty: 4,
      scenario: 'A arány **4 : 6**. Ha A mennyiség 300...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '4 egység = 300',
            result: ''
          },
          {
            label: 'B',
            formula: '6 egység = ?',
            result: ''
          }
        ]
      },
      options: ['400', '450', '500', '900'],
      answer: '450',
      keywords: ['arányosság'],
      solution: '1 egység = $75$. 6 egység = **450**.'
    }
  }
};
