export default {
  id: 'A-A-36',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Háromszög — hiányzó oldal',
      difficulty: 4,
      scenario: 'Egy háromszög oldalai közül kettő ismert: **7 cm** és **9 cm**. A kerület **22 cm**.',
      question: 'Mekkora a harmadik oldal?',
      visual: {
        type: 'triangle',
        type2: 'general',
        base: 9,
        side: 7,
        unit: 'cm'
      },
      options: ['4 cm', '5 cm', '6 cm', '8 cm'],
      answer: '6 cm',
      keywords: ['kerület', 'háromszög'],
      solution: 'Harmadik oldal: $22 - 7 - 9 = \\mathbf{6}$ cm.'
    }
  }
};
