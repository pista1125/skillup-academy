export default {
  id: 'H-T-11',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '1.2',
      title: 'Csempesorok lépcsője',
      difficulty: 3,
      scenario: 'Az ábrán egy csempeminta első négy sorát látod. Minden új sorban **2-vel több** csempe van, mint az előzőben.',
      question: 'Hány csempe lesz a **6. sorban**?',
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
      options: ['10 db', '12 db', '14 db', '16 db'],
      answer: '12 db',
      keywords: ['ábrasorozat', 'szabálykövetés', 'sorszám'],
      solution: `Folytassuk kettesével a sorokat:
- 5. sor: 8 + 2 = 10 db
- 6. sor: 10 + 2 = **12 db**

(Rövidebben: a sor sorszámának kétszerese, 6 · 2 = **12 db**.)`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '1.2',
      title: 'Négyzetszámok',
      difficulty: 3,
      scenario: 'A sorozat első tagjai: 1, 4, 9, 16, 25, ... A szabály: $a_n = n^2$.',
      question: 'Mi a sorozat **8. tagja**?',
      visual: {
        type: 'sequence',
        elements: ['1', '4', '9', '16', '25', '36', '49', '?']
      },
      options: ['56', '60', '64', '72'],
      answer: '64',
      keywords: ['négyzetszám', 'sorozat', 'szabály'],
      solution: `**Szabály alkalmazása:**

$a_n = n^2$, tehát $a_8 = 8^2 = \\mathbf{64}$.`
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '1.4',
      title: 'A sorozat 10. eleme',
      difficulty: 2,
      scenario: 'Egy számtani sorozat első öt eleme látható az ábrán. A sorozat $n$-edik elemét az $a_n = 4n + 1$ képlet adja meg.',
      question: 'Melyik szám a sorozat **10. eleme** ($a_{10}$)?',
      visual: {
        type: 'sequence',
        elements: [5, 9, 13, 17, 21]
      },
      options: ['37', '40', '41', '45'],
      answer: '41',
      keywords: ['sorozat', 'adott sorszámú elem', 'számtani sorozat'],
      solution: `Helyettesítsük be $n = 10$-et a képletbe:
$$a_{10} = 4 \\cdot 10 + 1 = 40 + 1 = \\mathbf{41}$$

*A 37 a 9. elem, a 45 pedig a 11. elem lenne.*`
    }
  }
};
