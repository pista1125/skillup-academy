export default {
  id: 'A-T-44',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.2',
      title: 'Szabályos hatszög szimmetriái',
      difficulty: 3,
      scenario: 'Egy szabályos hatszögnek több szimmetriatengelye van.',
      question: 'Hány **szimmetriatengelye** van egy szabályos hatszögnek?',
      visual: {
        type: 'formula',
        text: 'szabályos hatszög'
      },
      options: ['3', '4', '6', '12'],
      answer: '6',
      keywords: ['szimmetria', 'szabályos sokszög'],
      solution: 'Egy szabályos $n$-szögnek **$n$ szimmetriatengelye** van. Hatszögnél: $\\mathbf{6}$.'
    }
  }
};
