export default {
  id: 'A-A-31',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Szabályos háromszög — kerület/oldal',
      difficulty: 3,
      scenario: 'Egy szabályos (egyenlő oldalú) háromszög kerülete **27 cm**.',
      question: 'Mekkora egy oldala?',
      visual: {
        type: 'triangle',
        type2: 'equilateral',
        base: 9,
        side: 9,
        unit: 'cm'
      },
      options: ['3 cm', '6 cm', '9 cm', '13{,}5 cm'],
      answer: '9 cm',
      keywords: ['kerület', 'háromszög'],
      solution: '$K = 3a \\Rightarrow a = 27/3 = \\mathbf{9}$ cm.'
    }
  }
};
