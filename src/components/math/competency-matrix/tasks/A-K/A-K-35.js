export default {
  id: 'A-K-35',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett kocka 5×5×5 — 3 oldal',
      difficulty: 7,
      scenario: 'Egy **5 × 5 × 5**-ös kockát befestünk.',
      question: 'Hány kis kockának lesz **pontosan 3 oldala** festett?',
      visual: {
        type: 'bigCube',
        n: 5,
        highlight: 'corner'
      },
      options: ['4', '8', '12', '24'],
      answer: '8',
      keywords: ['festett kocka', 'térbeli'],
      solution: '3 oldala festett = sarokkockák. Minden kockának **8 sarka** van.'
    }
  }
};
