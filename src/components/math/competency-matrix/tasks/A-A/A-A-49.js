export default {
  id: 'A-A-49',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '3.2.2',
      thinkingSub: '2.3',
      title: 'Befoglaló kocka — henger',
      difficulty: 5,
      scenario: 'Egy henger átmérője **6 cm**, magassága **6 cm**.',
      question: 'Mekkora a **minimális kocka**, amibe belefér?',
      visual: {
        type: 'box3d',
        box: {
          l: 6,
          w: 6,
          h: 6
        },
        cubeEdge: 6,
        unit: 'cm'
      },
      options: ['3 cm', '6 cm', '9 cm', '12 cm'],
      answer: '6 cm',
      keywords: ['befoglaló test'],
      solution: 'A henger átmérője $= $ magassága $= 6$ cm, ezért egy **6 cm élű kockába** pont belefér.'
    }
  }
};
