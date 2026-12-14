export default {
  id: 'A-T-45',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Konzervdoboz felülnézete',
      difficulty: 1,
      scenario: 'Egy henger alakú konzervdoboz az asztalon áll. Pontosan **felülről** nézünk le rá.',
      question: 'Milyen síkidomot látunk felülnézetből?',
      visual: {
        type: 'cylinder',
        hLabel: '12 cm',
        label: 'konzervdoboz'
      },
      options: ['kört', 'négyzetet', 'háromszöget', 'téglalapot'],
      answer: 'kört',
      keywords: ['henger', 'felülnézet', 'kör'],
      solution: 'A henger teteje (alaplapja) **kör** alakú, ezért pontosan felülről nézve **kört** látunk.'
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Kocka nézete',
      difficulty: 2,
      scenario: 'Egy **4 × 4 × 4**-es kockát oldalról nézünk.',
      question: 'Milyen alakú az **oldalnézete**?',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 4,
          h: 4
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['Kör', 'Négyzet', 'Háromszög', 'Hatszög'],
      answer: 'Négyzet',
      keywords: ['nézet', 'kocka'],
      solution: 'Egy kockának minden lapja **négyzet**, ezért az oldalnézet is **négyzet**.'
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '1.1',
      title: 'Egyenes körhenger hálója',
      difficulty: 1,
      scenario: 'Egy zárt, egyenes körhenger alakú papírdobozt az élei és egy alkotója mentén felvágunk, majd síkba kiterítünk.',
      question: 'Milyen síkidomokból áll a henger kiterített hálója?',
      visual: {
        type: 'cylinder',
        rLabel: 'r',
        hLabel: 'm'
      },
      options: [
        '2 egybevágó kör és 1 téglalap',
        '1 kör és 1 háromszög',
        '2 egybevágó kör és 2 téglalap',
        '1 kör és 1 körcikk'
      ],
      answer: '2 egybevágó kör és 1 téglalap',
      keywords: ['henger', 'testháló', 'testek alkotóelemei'],
      solution: `A zárt egyenes körhengernek két egybevágó körlapja (alaplap és fedőlap) van, a palástja pedig kiterítve egy **téglalap** (amelynek oldalai a kör kerülete és a henger magassága).

Tehát a háló **2 egybevágó körből és 1 téglalapból** áll.

*(Az 1 kör és 1 körcikk a kúp hálója lenne.)*`
    }
  }
};
