export default {
  id: 'A-T-20',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Háromszög kerülete — vitorla',
      difficulty: 2,
      scenario: 'Egy vitorla egyenlő szárú háromszög alakú, az alapja **4 m**, a szárai egyaránt **5 m**.',
      question: 'Mekkora a vitorla **kerülete**?',
      visual: {
        type: 'triangle',
        type2: 'isosceles',
        base: 4,
        side: 5,
        unit: 'm'
      },
      options: ['9 m', '13 m', '14 m', '20 m'],
      answer: '14 m',
      keywords: ['kerület', 'háromszög'],
      solution: '$K = 4 + 5 + 5 = \\mathbf{14}$ m.'
    }
  }
};
