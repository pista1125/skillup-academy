export default {
  id: 'A-K-11',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett kocka — 1 oldal',
      difficulty: 6,
      scenario: 'Egy **3 × 3 × 3-as** kockát kívülről befestünk, majd szétszedjük kis kockákra.',
      question: 'Hány kis kockának lesz **pontosan 1 oldala** festett?',
      visual: {
        type: 'bigCube',
        n: 3,
        highlight: 'face'
      },
      options: ['6', '8', '12', '27'],
      answer: '6',
      keywords: ['festett kocka', 'térbeli gondolkodás'],
      solution: '1 oldala festett = lapok közepe. 6 lap × 1 középkocka = **6**.'
    }
  }
};
