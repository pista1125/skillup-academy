export default {
  id: 'S-A-39',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Kétfeltétes pizza',
      difficulty: 5,
      scenario: 'A pizzériában négy extra feltét közül — kukorica, gomba, sonka, olívabogyó — pontosan **2 különböző** feltétet választhatsz a pizzádra.',
      question: 'Hányféle kétfeltétes pizza rendelhető?',
      options: ['4-féle', '6-féle', '8-féle', '12-féle'],
      answer: '6-féle',
      keywords: ['kombinatorika', 'párosítás', 'sorrend nem számít'],
      solution: `Soroljuk fel a lehetséges párokat (a sorrend nem számít, mert a kukorica–gomba ugyanaz a pizza, mint a gomba–kukorica):

- kukoricával: kukorica–gomba, kukorica–sonka, kukorica–olíva (**3**)
- gombával (új párok): gomba–sonka, gomba–olíva (**2**)
- sonkával (új pár): sonka–olíva (**1**)

Összesen: 3 + 2 + 1 = **6-féle** pizza.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Pizzafeltét kombinációk',
      difficulty: 4,
      scenario: 'Egy pizzériában **4 féle** alap és **5 féle** feltét közül lehet választani. Egy alap és egy feltét kerül egy pizzára.',
      question: 'Hány különböző pizza készíthető?',
      options: ['9', '12', '20', '45'],
      answer: '20',
      keywords: ['szorzási elv'],
      solution: `$$4 \\cdot 5 = \\mathbf{20}$$

**A helyes válasz: 20.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.3',
      title: 'Pizzafeltétek — három különböző',
      difficulty: 5,
      scenario: 'Egy pizzériában 7 különböző feltét (sonka, gomba, kukorica, olívabogyó, bacon, jalapeno, ananász) közül pontosan 3 különbözőt választhatunk az akciós pizzára. A feltétek felrakási sorrendje nem számít.',
      question: 'Hányféle különböző pizzát állíthatunk össze?',
      visual: null,
      options: ['21', '35', '105', '210'],
      answer: '35',
      keywords: ['kombinatorika', 'kombináció', 'ismétlés nélküli kiválasztás'],
      solution: `Ha a sorrend számítana, $7 \\cdot 6 \\cdot 5 = 210$-féleképpen választhatnánk 3 feltétet.

Mivel ugyanaz a 3 feltét $3! = 3 \\cdot 2 \\cdot 1 = 6$-féle sorrendben adja ugyanazt a pizzát, osztanunk kell 6-tal:

$$\\binom{7}{3} = \\frac{7 \\cdot 6 \\cdot 5}{3 \\cdot 2 \\cdot 1} = \\mathbf{35}$$

*A 210 a sorrend figyelembevételével kapott szám, a 21 pedig a téves $7 \\cdot 3$ szorzat.*`
    }
  }
};
