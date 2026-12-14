export default {
  id: 'H-A-27',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Mozaikcsempék sorai',
      difficulty: 4,
      scenario: 'Rajzórán Nóri színes négyzetekből rak ki mintát. Az 1. sorban 2, a 2. sorban 5, a 3. sorban 8, a 4. sorban 11 négyzet van, és minden további sor ugyanazzal a szabállyal nő.',
      question: 'Hány négyzet lesz a **8. sorban**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 2
          },
          {
            label: '2. sor',
            count: 5
          },
          {
            label: '3. sor',
            count: 8
          },
          {
            label: '4. sor',
            count: 11
          }
        ]
      },
      options: ['20 négyzet', '21 négyzet', '23 négyzet', '26 négyzet'],
      answer: '23 négyzet',
      keywords: ['sorozat', 'szabály', 'adott sorszámú elem'],
      solution: `Minden új sorban **3-mal több** négyzet van: 5 − 2 = 3, 8 − 5 = 3.

A 4. sorban 11 négyzet áll, innen még 4 sort lépünk előre a 8. sorig:
- 4 · 3 = 12 négyzetet kell hozzáadni
- 11 + 12 = **23 négyzet**

*Vigyázz: a 8. sor nem 8 · 3 = 24, mert az 1. sorban csak 2 négyzet volt!*`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Sorozat 6. eleme',
      difficulty: 4,
      scenario: 'Egy sorozat első tagja **4**, minden következő **4-vel több**.',
      question: 'Mi a **6.** eleme?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 4,
            label: '1. sor'
          },
          {
            count: 8,
            label: '2. sor'
          },
          {
            count: 12,
            label: '3. sor'
          },
          {
            count: 16,
            label: '4. sor'
          }
        ]
      },
      options: ['20', '24', '28', '32'],
      answer: '24',
      keywords: ['sorozat'],
      solution: '$a_n = 4 + 4(n-1) = 4 + 4 \\cdot 5 = 24$.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '2.4',
      title: 'Kerti lépcső díszkövei',
      difficulty: 5,
      scenario: 'Egy teraszhoz **12 fokú** kerti lépcső készül. A legfelső (1.) lépcsőfokhoz **6 db** díszkő kell, és minden lejjebb lévő fokhoz **4 db-bal több**, mint a felette lévőhöz.',
      question: 'Összesen hány díszkőre van szükség a 12 lépcsőfokhoz?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. fok',
            count: 6
          },
          {
            label: '2. fok',
            count: 10
          },
          {
            label: '3. fok',
            count: 14
          }
        ]
      },
      options: ['50 db', '312 db', '336 db', '360 db'],
      answer: '336 db',
      keywords: ['számtani sorozat', 'sorozat összege', 'Gauss-módszer'],
      solution: `Az első elem $a_1 = 6$, a különbség $d = 4$, a fokok száma $n = 12$.

Először számoljuk ki a 12. fokhoz szükséges díszkövek számát:
$$a_{12} = 6 + 11 \\cdot 4 = 6 + 44 = 50\\text{ db}.$$

A 12 fok összes díszköve (párosítással / összegképlettel):
$$S_{12} = \\frac{(a_1 + a_{12}) \\cdot 12}{2} = \\frac{(6 + 50) \\cdot 12}{2} = 56 \\cdot 6 = \\mathbf{336}\\text{ db}.$$

*Az 50 db csak az utolsó lépcsőfok darabszáma, a 360 db pedig akkor jön ki, ha az utolsó fokot tévesen $6 + 12 \\cdot 4 = 54$-nek számoljuk.*`
    }
  }
};
