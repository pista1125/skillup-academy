export default {
  id: 'A-A-32',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Forgás 180°',
      difficulty: 3,
      scenario: 'A turista **délkelet** felé néz, majd **180°-kal** elfordul.',
      question: 'Milyen irányba néz?',
      visual: {
        type: 'compass',
        center: 'T',
        points: [
          {
            label: 'T',
            direction: 'SE'
          }
        ]
      },
      options: ['Délkeletre', 'Északnyugatra', 'Északkeletre', 'Délnyugatra'],
      answer: 'Északnyugatra',
      keywords: ['égtájak', 'forgatás'],
      solution: 'Délkelet ellentéte: **északnyugat**.'
    }
  }
};
