export default {
  id: 'A-K-34',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Téglalap vs négyzet — tengelyek',
      difficulty: 6,
      scenario: 'Egy **nem négyzet alakú téglalap** és egy **négyzet** szimmetriatengelyeit vizsgáljuk.',
      question: 'Hány tengellyel **több** van a négyzetnek?',
      visual: {
        type: 'comparison',
        a: 4,
        b: 4,
        unit: 'cm'
      },
      options: ['0', '1', '2', '4'],
      answer: '2',
      keywords: ['szimmetria'],
      solution: 'Téglalap: **2** tengely. Négyzet: **4** tengely (a 2 oldalfelező + 2 átló). Különbség: $4 - 2 = \\mathbf{2}$.'
    }
  }
};
