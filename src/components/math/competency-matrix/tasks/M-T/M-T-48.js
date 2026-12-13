export default {
  id: 'M-T-48',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Helyi érték — 25701',
      difficulty: 2,
      scenario: 'Figyeld meg a **25701** szám jegyeit.',
      question: 'Melyik helyi értéken áll a **7**-as?',
      visual: {
        type: 'table',
        caption: 'Helyi értékek',
        headers: ['TezrEk', 'Ezrek', 'Százasok', 'Tízesek', 'Egyesek'],
        rows: [
          ['2', '5', '7', '0', '1']
        ]
      },
      options: ['egyesek', 'tízesek', 'százasok', 'ezrek'],
      answer: 'ezrek',
      keywords: ['helyi érték'],
      solution: 'A **7** a **ezrek** helyén áll.'
    }
  }
};
