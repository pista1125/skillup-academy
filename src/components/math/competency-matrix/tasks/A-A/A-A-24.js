export default {
  id: 'A-A-24',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Égtájak — fordulás',
      difficulty: 3,
      scenario: 'A turista **észak** felé néz, majd **90°-kal jobbra** fordul.',
      question: 'Milyen irányba néz?',
      visual: {
        type: 'compass',
        center: 'T',
        points: [
          {
            label: 'É',
            direction: 'N'
          }
        ]
      },
      options: ['Északra', 'Keletre', 'Délre', 'Nyugatra'],
      answer: 'Keletre',
      keywords: ['égtájak', 'forgatás'],
      solution: 'Északról jobbra 90°: **Kelet**.'
    }
  }
};
