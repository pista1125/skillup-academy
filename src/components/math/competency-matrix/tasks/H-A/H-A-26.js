export default {
  id: 'H-A-26',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Építőkocka-lépcső 7. sora',
      difficulty: 3,
      scenario: 'Beni kis fakockákból lépcsőt épít. Az első négy sorban a kockák száma az ábrán látható, és minden új sorban ugyanannyival több kocka van, mint az előzőben.',
      question: 'Hány kocka lesz a **7. sorban**?',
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
      options: ['13 kocka', '15 kocka', '17 kocka', '19 kocka'],
      answer: '15 kocka',
      keywords: ['sorozat', 'szabálykövetés', 'adott sorszámú elem'],
      solution: `Nézzük meg, mennyivel nő a kockák száma soronként:
- 3 → 5 → 7 → 9, tehát minden új sorban **2-vel több** kocka van.

Folytassuk a 7. sorig:
- 5. sor: 9 + 2 = 11 kocka
- 6. sor: 11 + 2 = 13 kocka
- 7. sor: 13 + 2 = **15 kocka**

*Vigyázz: a 13 a 6. sor, nem a 7.!*`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Sorozat 8. eleme',
      difficulty: 4,
      scenario: 'Egy sorozat első tagja **2**, minden következő **3-vel több**.',
      question: 'Mi a **8.** eleme?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 2,
            label: '1. sor'
          },
          {
            count: 5,
            label: '2. sor'
          },
          {
            count: 8,
            label: '3. sor'
          },
          {
            count: 11,
            label: '4. sor'
          }
        ]
      },
      options: ['20', '23', '26', '29'],
      answer: '23',
      keywords: ['sorozat'],
      solution: '$a_n = 2 + 3(n-1) = 2 + 3 \\cdot 7 = 23$.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Futóedzés heti távja',
      difficulty: 4,
      scenario: 'Márk félmaratonra készül. Az **1. héten 12 km**-t fut, majd minden következő héten pontosan **2,5 km-rel többet**, mint az előző héten.',
      question: 'Hányadik héten fut először pontosan **42 km**-t?',
      visual: {
        type: 'table',
        caption: 'Márk edzésterve',
        headers: ['Hét', '1. hét', '2. hét', '3. hét', '…', 'n. hét'],
        rows: [
          ['Táv (km)', '12', '14,5', '17', '…', '42']
        ]
      },
      options: ['12. héten', '13. héten', '14. héten', '17. héten'],
      answer: '13. héten',
      keywords: ['számtani sorozat', 'elem sorszáma', 'egyenlet'],
      solution: `A heti távok számtani sorozatot alkotnak: $a_1 = 12$ és $d = 2{,}5$.

Az $n$-edik hét távja:
$$a_n = 12 + (n - 1) \\cdot 2{,}5 = 42$$

Rendezzük az egyenletet:
$$(n - 1) \\cdot 2{,}5 = 42 - 12 = 30$$
$$n - 1 = 30 : 2{,}5 = 12 \\implies n = \\mathbf{13}.$$

*A „12. héten” a leggyakoribb csapda: a 30 : 2,5 = 12 csak az emelések száma, ehhez hozzá kell adni az 1. hetet is.*`
    }
  }
};
