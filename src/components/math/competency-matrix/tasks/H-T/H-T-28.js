export default {
  id: 'H-T-28',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.4',
      title: 'Növekvő lépések',
      difficulty: 3,
      scenario: 'A számsorozatban az egymás melletti számok különbsége minden lépésben **1-gyel nő**.',
      question: 'Melyik szám következik a sorozatban?',
      visual: {
        type: 'sequence',
        elements: ['2', '4', '7', '11', '16', '?']
      },
      options: ['20', '21', '22', '23'],
      answer: '22',
      keywords: ['sorozat', 'különbség', 'szabálykövetés'],
      solution: `Nézzük meg, mennyivel nőnek a számok: +2, +3, +4, +5.

A következő lépésben **6-ot** kell hozzáadni: 16 + 6 = **22**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 5',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['1', '4', '9', '16', '25', '?']
      },
      options: ['35', '36', '37', '39'],
      answer: '36',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **négyzetek**. Következő: **36**.'
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Növekvő különbségek',
      difficulty: 3,
      scenario: 'Egy számsorozat szomszédos tagjainak különbsége szabályosan változik:',
      question: 'Melyik szám következik a sorozatban?',
      visual: {
        type: 'sequence',
        elements: [2, 5, 10, 17, 26, '?']
      },
      options: ['35', '36', '37', '39'],
      answer: '37',
      keywords: ['sorozat', 'különbségsorozat', 'szabálykövetés'],
      solution: `Vizsgáljuk a szomszédos elemek különbségeit:
$5 - 2 = 3$, $10 - 5 = 5$, $17 - 10 = 7$, $26 - 17 = 9$.

A különbségek a páratlan számok ($+3, +5, +7, +9$), tehát a következő növekedés $+11$:
$26 + 11 = \\mathbf{37}$ (a szabály egyébként $a_n = n^2 + 1$, így $6^2 + 1 = 37$).

*A 35 akkor adódna, ha az előző $+9$ különbséget ismételnénk meg.*`
    }
  }
};
