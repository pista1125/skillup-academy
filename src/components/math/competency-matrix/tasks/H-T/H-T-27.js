export default {
  id: 'H-T-27',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Ugrálás négyesével',
      difficulty: 1,
      scenario: 'Egy kis béka minden ugrással ugyanannyit halad előre a számozott köveken.',
      question: 'Melyik számra ugrik legközelebb a béka?',
      visual: {
        type: 'sequence',
        elements: ['4', '8', '12', '16', '20', '?']
      },
      options: ['22', '24', '26', '28'],
      answer: '24',
      keywords: ['sorozat', 'többszörös', 'szabály'],
      solution: `A béka minden ugrással **4-gyel nagyobb** számra érkezik: 4 + 4 = 8, 8 + 4 = 12.

A 20 után a következő szám: 20 + 4 = **24**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 4',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['3', '6', '9', '12', '15', '?']
      },
      options: ['17', '18', '19', '21'],
      answer: '18',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **+3**. Következő: **18**.'
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Váltakozó előjelű sorozat',
      difficulty: 2,
      scenario: 'Egy számsorozat minden tagját úgy kapjuk, hogy az előzőt ugyanazzal a negatív számmal szorozzuk meg:',
      question: 'Mi a sorozat következő eleme?',
      visual: {
        type: 'sequence',
        elements: [2, '−6', 18, '−54', '?']
      },
      options: ['−162', '−108', '108', '162'],
      answer: '162',
      keywords: ['sorozat', 'mértani sorozat', 'előjelszabály'],
      solution: `A hányados minden lépésben $-3$:
$2 \\cdot (-3) = -6$, $(-6) \\cdot (-3) = 18$, $18 \\cdot (-3) = -54$.

A következő tag: $(-54) \\cdot (-3) = \\mathbf{162}$.

*A $-162$ akkor jönne ki, ha elfelejtenénk, hogy két negatív szám szorzata pozitív.*`
    }
  }
};
