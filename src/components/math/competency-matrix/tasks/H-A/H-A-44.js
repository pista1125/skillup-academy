export default {
  id: 'H-A-44',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Játékvonat és az igazi mozdony',
      difficulty: 4,
      scenario: 'Kristóf modellvonatán **1 cm** a valóságban **50 cm**-nek felel meg. A játékmozdony hossza **24 cm**.',
      question: 'Hány **méter** hosszú az igazi mozdony?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Modell',
            formula: '1 cm → 50 cm',
            result: '24 cm'
          },
          {
            label: 'Igazi mozdony',
            formula: '24 · 50 cm',
            result: '? m'
          }
        ]
      },
      options: ['10 m', '12 m', '15 m', '24 m'],
      answer: '12 m',
      keywords: ['méretarány', 'mértékegység-váltás', 'modell'],
      solution: `1. Számoljuk ki az igazi mozdony hosszát centiméterben:
   24 · 50 = 1 200 cm.
2. Váltsuk át méterbe (100 cm = 1 m):
   1 200 : 100 = **12 m**.

*Tipp: 2 cm a modellen 100 cm = 1 m a valóságban, ezért 24 : 2 = 12 m!*`
    },
    6: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Modellautó — méretarány',
      difficulty: 4,
      scenario: 'Egy modellautó méretaránya **1 : 24**. A modell hossza **18 cm**.',
      question: 'Hány **cm** a valódi autó hossza?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Modell',
            formula: '18 cm',
            result: ''
          },
          {
            label: 'Valóság',
            formula: '18 · 24',
            result: '?'
          }
        ]
      },
      options: ['360 cm', '420 cm', '432 cm', '480 cm'],
      answer: '432 cm',
      keywords: ['méretarány'],
      solution: '$18 \\cdot 24 = \\mathbf{432}$ cm.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '2.2',
      title: 'Tározó töltése szivattyúkkal',
      difficulty: 3,
      scenario: 'Egy mezőgazdasági víztározót **3 egyforma teljesítményű szivattyú** egyszerre működtetve **10 óra** alatt tölt meg.',
      question: 'Hány óra alatt tölti meg ugyanazt a tározót **5 ilyen szivattyú** egyszerre működtetve?',
      visual: {
        type: 'table',
        caption: 'Szivattyúk száma és töltési idő',
        headers: ['Szivattyúk száma', 'Töltési idő'],
        rows: [
          ['3 db', '10 óra'],
          ['5 db', '? óra']
        ]
      },
      options: ['5 óra', '6 óra', '8 óra', '16,7 óra'],
      answer: '6 óra',
      keywords: ['fordított arányosság', 'változók közötti kapcsolat'],
      solution: `Több szivattyúval arányosan **kevesebb** idő alatt telik meg a tározó (fordított arányosság).

A szükséges összes munka:
$$3 \\cdot 10 = 30\\text{ szivattyúóra}.$$

5 szivattyú esetén az idő:
$$30 : 5 = \\mathbf{6}\\text{ óra}.$$

*A 16,7 óra egyenes arányossággal ($10 \\cdot 5 : 3$) jönne ki, ami ellentmond a józan észnek (több szivattyú nem dolgozhat lassabban).*`
    }
  }
};
