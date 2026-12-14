export default {
  id: 'H-A-03',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Kerti kőlapok sorai',
      difficulty: 4,
      scenario: 'Gábor színes kőlapokból rak ki egy lépcsőzetes utat a kertben. Az 1. sorban **3 lap**, a 2. sorban **5 lap**, a 3. sorban **7 lap**, a 4. sorban **9 lap** van.',
      question: 'Hány kőlap lesz a **8. sorban**, ha ugyanezzel a szabállyal folytatja?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 3
          },
          {
            label: '2. sor',
            count: 5
          },
          {
            label: '3. sor',
            count: 7
          },
          {
            label: '4. sor',
            count: 9
          }
        ]
      },
      options: ['15 db', '17 db', '18 db', '19 db'],
      answer: '17 db',
      keywords: ['sorozat', 'szabálykövetés', 'sorszám'],
      solution: `Minden új sorban **2-vel több** kőlap van, mint az előzőben.

Folytassuk a 4. sortól:
- 5. sor: 9 + 2 = 11 db
- 6. sor: 11 + 2 = 13 db
- 7. sor: 13 + 2 = 15 db
- 8. sor: 15 + 2 = **17 db**

*Gyorsabban: a 4. sortól a 8. sorig 4 lépés van, 9 + 4 · 2 = 17 db.*`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Mozaik mintázat',
      difficulty: 4,
      scenario: 'Egy mozaik minta a következőképpen épül fel: minden új sor 2 kockával több az előzőnél. Az 1. sor 1 kockából áll.',
      question: 'Hány kockából áll a **10. sor**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 1,
            label: '1. sor'
          },
          {
            count: 3,
            label: '2. sor'
          },
          {
            count: 5,
            label: '3. sor'
          },
          {
            count: 7,
            label: '4. sor'
          }
        ]
      },
      options: ['17', '19', '20', '21'],
      answer: '19',
      keywords: ['sorozat', 'szabálykövetés'],
      solution: `**Szabály felírása:**

$a_n = 1 + 2(n-1) = 2n - 1$

- $a_1 = 1$
- $a_{10} = 2 \\cdot 10 - 1 = \\mathbf{19}$ kocka`
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Mozaikburkolat — hanyadik sor?',
      difficulty: 5,
      scenario: 'Egy díszfalat négyzetes mozaikcsempékkel raknak ki lentről felfelé haladva. Az első négy sor csempeszáma az ábrán látható, és a szabály ugyanígy folytatódik tovább.',
      question: 'Hányadik sorba kerül pontosan **49 db** csempe?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 4
          },
          {
            label: '2. sor',
            count: 7
          },
          {
            label: '3. sor',
            count: 10
          },
          {
            label: '4. sor',
            count: 13
          }
        ]
      },
      options: ['15. sor', '16. sor', '17. sor', '18. sor'],
      answer: '16. sor',
      keywords: ['számtani sorozat', 'elem sorszáma', 'szabálykövetés'],
      solution: `Minden sorban 3 csempével több van az előzőnél, az 1. sorban 4 db, így az $n$-edik sor képlete:
$$a_n = 4 + (n - 1) \\cdot 3 = 3n + 1.$$

Keressük azt az $n$-et, amelyre $3n + 1 = 49$:
$$3n = 48 \\implies n = \\mathbf{16}.$$

*A 15. sor akkor jön ki, ha a $(49 - 4) : 3 = 15$ osztás után elfelejtjük hozzáadni az 1. sort.*`
    }
  }
};
