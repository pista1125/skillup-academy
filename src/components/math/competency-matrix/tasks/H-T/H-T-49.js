export default {
  id: 'H-T-49',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '1.4',
      title: 'Lépcsős kockatorony',
      difficulty: 3,
      scenario: 'Peti építőkockákból négy soros lépcsőt épít. Az 1. sorba 2, a 2. sorba 4, a 3. sorba 6, a 4. sorba 8 kockát tesz.',
      question: 'Hány építőkockát használt fel Peti **összesen** a 4 sorhoz?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 2
          },
          {
            label: '2. sor',
            count: 4
          },
          {
            label: '3. sor',
            count: 6
          },
          {
            label: '4. sor',
            count: 8
          }
        ]
      },
      options: ['16 kocka', '18 kocka', '20 kocka', '24 kocka'],
      answer: '20 kocka',
      keywords: ['sorozat összege', 'összeadás', 'lépcső'],
      solution: `Adjuk össze a négy sorban lévő kockákat:

2 + 4 + 6 + 8 = **20 kocka**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Kávézó — bögreszám',
      difficulty: 2,
      scenario: 'A kávézóban minden asztalon 4 bögre található; egy reggel 7 asztal van megterítve.',
      question: 'Összesen hány **bögre** van az asztalokon?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 4,
            label: '1. asztal'
          },
          {
            count: 4,
            label: '2. asztal'
          },
          {
            count: 4,
            label: '3. asztal'
          },
          {
            count: 4,
            label: '...'
          },
          {
            count: 4,
            label: '7. asztal'
          }
        ]
      },
      options: ['24', '26', '28', '32'],
      answer: '28',
      keywords: ['szorzás'],
      solution: '$7 \\cdot 4 = \\mathbf{28}$ bögre.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '1.4',
      title: 'Kávézó — bögrepiramis',
      difficulty: 3,
      scenario: 'Egy kávézó kirakatában bögrékből építenek tornyot: a legfelső (1.) sorban **2**, alatta **4**, a 3. sorban **6**, a 4. sorban **8** bögre áll, és így tovább, soronként 2-vel több, összesen **7 sorban**.',
      question: 'Összesen hány bögre alkotja a **7 soros** tornyot?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 2
          },
          {
            label: '2. sor',
            count: 4
          },
          {
            label: '3. sor',
            count: 6
          },
          {
            label: '4. sor',
            count: 8
          }
        ]
      },
      options: ['42 db', '49 db', '56 db', '64 db'],
      answer: '56 db',
      keywords: ['sorozat összege', 'számtani sorozat'],
      solution: `A 7 sor bögreszámai: $2, 4, 6, 8, 10, 12, 14$.
Összegük:
$$S_7 = \\frac{(2 + 14) \\cdot 7}{2} = 8 \\cdot 7 = \\mathbf{56}\\text{ db.}$$

*A 42 db csak 6 sor összege lenne ($2 + 4 + 6 + 8 + 10 + 12 = 42$).*`
    }
  }
};
