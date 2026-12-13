export default {
  id: 'A-T-32',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Betű tükörképe — M',
      difficulty: 2,
      scenario: 'Az **M** betűt függőleges tengelyre tükrözzük (mint egy tóparton a vízen).',
      question: 'Melyik betű lesz a tükörkép?',
      visual: {
        type: 'mirrorChoice',
        letter: 'M',
        axis: 'horizontal'
      },
      options: ['M', 'W', 'E', 'N'],
      answer: 'W',
      keywords: ['tükrözés', 'szimmetria', 'betű'],
      solution: `A **vízszintes tengelyre** (vízparti felszínre) tükrözés után a betű **fejjel lefelé** áll.

Az **M** fejjel lefelé egy **W**-nek látszik.

A helyes válasz: **W**.`
    }
  }
};
