export default {
  id: 'H-T-30',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.4',
      title: 'Feleződő szalag',
      difficulty: 2,
      scenario: 'Nóri egy szalagot minden lépésben pontosan kettévág, és felírja az új darab hosszát centiméterben.',
      question: 'Hány centiméter hosszú lesz a következő darab?',
      visual: {
        type: 'sequence',
        elements: ['80', '40', '20', '10', '?']
      },
      options: ['2 cm', '4 cm', '5 cm', '8 cm'],
      answer: '5 cm',
      keywords: ['sorozat', 'felezés', 'osztás'],
      solution: `Minden szám az előzőnek a **fele** (2-vel osztunk): 80 : 2 = 40, 40 : 2 = 20, 20 : 2 = 10.

Ezért a következő hossz: 10 : 2 = **5 cm**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 7',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['64', '32', '16', '8', '4', '?']
      },
      options: ['1', '2', '3', '5'],
      answer: '2',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **÷2**. Következő: **2**.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '1.4',
      title: 'Hányadik elem a 74?',
      difficulty: 3,
      scenario: 'Egy számsorozat 1. eleme **14**, és minden következő eleme **6**-tal nagyobb az előzőnél.',
      question: 'Hányadik eleme a sorozatnak a **74**?',
      visual: {
        type: 'sequence',
        elements: [14, 20, 26, 32, '…']
      },
      options: ['10.', '11.', '12.', '13.'],
      answer: '11.',
      keywords: ['számtani sorozat', 'elem sorszáma'],
      solution: `A különbség az 1. elemtől: $74 - 14 = 60$.
Ehhez $60 : 6 = 10$ lépés szükséges.

Mivel az 1. elemből indultunk, a sorszám: $1 + 10 = \\mathbf{11.}$

*A 10. a lépések száma, nem a sorszám.*`
    }
  }
};
