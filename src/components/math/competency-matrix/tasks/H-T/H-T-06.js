export default {
  id: 'H-T-06',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Hármasával előre',
      difficulty: 1,
      scenario: 'Az alábbi sorozatban minden szám **3-mal nagyobb** az előzőnél.',
      question: 'Melyik szám hiányzik a végéről?',
      visual: {
        type: 'sequence',
        elements: [5, 8, 11, 14, '?']
      },
      options: ['15', '16', '17', '18'],
      answer: '17',
      keywords: ['számsorozat', 'szabálykövetés', 'összeadás'],
      solution: `Az utolsó megadott szám a 14. A szabály szerint 3-at adunk hozzá:

14 + 3 = **17**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Páros számok sorozata',
      difficulty: 1,
      scenario: 'Az alábbi sorozatban minden szám 4-gyel nagyobb az előzőnél.',
      question: 'Mi a sorozat **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['2', '6', '10', '14', '18', '?']
      },
      options: ['20', '21', '22', '24'],
      answer: '22',
      keywords: ['sorozat', 'szabálykövetés'],
      solution: `**Szabály:** minden tag $+4$.

$18 + 4 = \\mathbf{22}$.`
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Csökkenő számtani sorozat',
      difficulty: 1,
      scenario: 'Az alábbi számtani sorozatban minden szám ugyanannyival kisebb az előzőnél.',
      question: 'Melyik szám kerül a kérdőjel helyére?',
      visual: {
        type: 'sequence',
        elements: [11, 7, 3, '−1', '−5', '?']
      },
      options: ['−1', '−7', '−9', '−11'],
      answer: '−9',
      keywords: ['számtani sorozat', 'negatív számok', 'különbség'],
      solution: `A sorozat különbsége (differenciája):
$$d = 7 - 11 = -4$$

A $-5$ utáni elem:
$$-5 - 4 = \\mathbf{-9}$$

*A −1 akkor adódna, ha −5-höz hozzáadnánk 4-et a kivonás helyett.*`
    }
  }
};
