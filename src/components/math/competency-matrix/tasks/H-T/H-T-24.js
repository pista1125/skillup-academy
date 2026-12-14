export default {
  id: 'H-T-24',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Visszaszámláló sorozat',
      difficulty: 2,
      scenario: 'A kártyákon lévő számok egyenletesen csökkennek.',
      question: 'Melyik szám kerül a **kérdőjel** helyére?',
      visual: {
        type: 'sequence',
        elements: [50, 43, 36, 29, '?']
      },
      options: ['21', '22', '23', '24'],
      answer: '22',
      keywords: ['számsorozat', 'kivonás', 'következő elem'],
      solution: `Nézzük meg, mennyivel csökkennek a számok: 50 − 43 = 7, 43 − 36 = 7, 36 − 29 = 7.

Minden lépésben 7-et vonunk ki: 29 − 7 = **22**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 1',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['2', '5', '8', '11', '14', '?']
      },
      options: ['16', '17', '18', '20'],
      answer: '17',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **+3**. Következő: **17**.'
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Növekvő lépésközű sorozat',
      difficulty: 3,
      scenario: 'Figyeld meg, hogyan változik az egymást követő elemek közötti különbség a következő számsorozatban!',
      question: 'Melyik szám kerül a kérdőjel helyére?',
      visual: {
        type: 'sequence',
        elements: [2, 5, 10, 17, 26, '?']
      },
      options: ['35', '36', '37', '39'],
      answer: '37',
      keywords: ['sorozat', 'szabályfelismerés', 'négyzetszámok'],
      solution: `Az egymást követő elemek különbségei sorban a páratlan számok:
- $5 - 2 = +3$
- $10 - 5 = +5$
- $17 - 10 = +7$
- $26 - 17 = +9$

A következő lépés $+11$:
$$26 + 11 = \\mathbf{37}$$

(Másik szabály: $a_n = n^2 + 1$, így $a_6 = 6^2 + 1 = 37$.)

*A 35 akkor adódna, ha az utolsó különbséget (+9) ismételnénk meg.*`
    }
  }
};
