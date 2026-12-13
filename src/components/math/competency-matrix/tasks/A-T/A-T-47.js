export default {
  id: 'A-T-47',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Háromszög belső szögei',
      difficulty: 1,
      scenario: 'Egy háromszög belső szögeinek összege állandó.',
      question: 'Mekkora ez az összeg?',
      visual: {
        type: 'triangle',
        type2: 'general',
        base: 6,
        side: 5,
        unit: 'cm'
      },
      options: ['90°', '180°', '270°', '360°'],
      answer: '180°',
      keywords: ['szög', 'háromszög'],
      solution: 'Minden háromszög belső szögeinek összege $\\mathbf{180°}$.'
    }
  }
};
