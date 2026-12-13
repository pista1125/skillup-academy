export default {
  id: 'M-T-47',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Helyi érték — 3482',
      difficulty: 2,
      scenario: 'Figyeld meg a **3482** szám jegyeit.',
      question: 'Melyik helyi értéken áll a **4**-as?',
      visual: {
        type: 'table',
        caption: 'Helyi értékek',
        headers: ['TezrEk', 'Ezrek', 'Százasok', 'Tízesek', 'Egyesek'],
        rows: [
          ['0', '3', '4', '8', '2']
        ]
      },
      options: ['egyesek', 'tízesek', 'százasok', 'századok'],
      answer: 'századok',
      keywords: ['helyi érték'],
      solution: 'A **4** a **századok** helyén áll.'
    }
  }
};
