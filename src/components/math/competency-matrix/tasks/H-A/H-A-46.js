export default {
  id: 'H-A-46',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Bábszínház nézőtere',
      difficulty: 5,
      scenario: 'A bábszínházban az 1. sorban **6 szék** van, a 2. sorban **8 szék**, a 3. sorban **10 szék**, és hátrafelé minden sorban 2-vel több szék áll.',
      question: 'Hányadik sorban van pontosan **20 szék**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 6
          },
          {
            label: '2. sor',
            count: 8
          },
          {
            label: '3. sor',
            count: 10
          }
        ]
      },
      options: ['6. sorban', '7. sorban', '8. sorban', '10. sorban'],
      answer: '8. sorban',
      keywords: ['sorozat', 'elem sorszáma', 'szabálykövetés'],
      solution: `Soroljuk fel a sorokat kettesével haladva:
- 1. sor: 6, 2. sor: 8, 3. sor: 10, 4. sor: 12,
- 5. sor: 14, 6. sor: 16, 7. sor: 18, **8. sor: 20**.

Így a **8. sorban** áll pontosan 20 szék.

*Vigyázz: a 10. sorban már 24 szék lenne, mert az 1. sor 6 székkel indult, nem 2-vel!*`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Színházszékek — n-edik sor',
      difficulty: 4,
      scenario: 'A nézőtér első sorában **18 szék** van; minden hátsóbb sorban **2-vel több**.',
      question: 'Hány szék van a **9. sorban**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 18,
            label: '1. sor'
          },
          {
            count: 20,
            label: '2. sor'
          },
          {
            count: 22,
            label: '3. sor'
          },
          {
            count: 24,
            label: '4. sor'
          }
        ]
      },
      options: ['30', '32', '34', '36'],
      answer: '34',
      keywords: ['sorozat', 'n-edik tag'],
      solution: '$a_9 = 18 + 8 \\cdot 2 = \\mathbf{34}$ szék.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '2.4',
      title: 'Szabadtéri színház nézőtere',
      difficulty: 6,
      scenario: 'Egy szabadtéri színház nézőterének **1. sorában 20 szék** van, és minden hátrébb lévő sorban **3-mal több szék** található, mint az előtte lévőben.',
      question: 'Hány szék van összesen az első **15 sorban**?',
      visual: {
        type: 'table',
        caption: 'Székek száma soronként',
        headers: ['Sor', '1. sor', '2. sor', '3. sor', '…', '15. sor'],
        rows: [
          ['Székek száma', '20', '23', '26', '…', '?']
        ]
      },
      options: ['62 db', '592 db', '615 db', '638 db'],
      answer: '615 db',
      keywords: ['számtani sorozat', 'sorozat összege', 'nézőtér'],
      solution: `A sorokban lévő székek száma számtani sorozat: $a_1 = 20$, $d = 3$, $n = 15$.

A 15. sorban lévő székek száma:
$$a_{15} = 20 + 14 \\cdot 3 = 20 + 42 = 62\\text{ db}.$$

Az első 15 sor összes széke:
$$S_{15} = \\frac{(a_1 + a_{15}) \\cdot 15}{2} = \\frac{(20 + 62) \\cdot 15}{2} = 41 \\cdot 15 = \\mathbf{615}\\text{ db}.$$

*A 62 db csak a 15. sor székeinek száma, a 638 db pedig akkor jönne ki kerekítve, ha a 15. sorba tévesen $20 + 15 \\cdot 3 = 65$ széket számolnánk.*`
    }
  }
};
