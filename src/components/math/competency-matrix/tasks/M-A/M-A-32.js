export default {
  id: 'M-A-32',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Kutyatáp egy hétre',
      difficulty: 5,
      scenario: 'Morzsa kutya minden nap **250 g** tápot eszik meg. A gazdája vett egy **2 kg**-os zsák tápot.',
      question: 'Hány teljes napra elég ez a zsák táp Morzsának?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napi adag',
            formula: '1 napra',
            result: '250 g'
          },
          {
            label: 'Teljes zsák',
            formula: '2 kg',
            result: '? napra'
          }
        ]
      },
      options: ['4 napra', '6 napra', '8 napra', '10 napra'],
      answer: '8 napra',
      keywords: ['tömeg', 'mértékegység-átváltás', 'osztás'],
      solution: `Váltsuk át a kilogrammot grammra! 1 kg = 1000 g, ezért:

- 2 kg = **2000 g**
- 1000 g-ba 4-szer fér bele a 250 g (4 · 250 = 1000)
- ezért 2000 g-ba kétszer annyiszor: 2000 : 250 = **8 nap**

*Vigyázz: mindig azonos mértékegységben (grammban) számolj!*`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Kávéfogyasztás — iroda',
      difficulty: 4,
      scenario: 'Egy irodában **napi 18 kávét** főznek, egy kávé **12 g** kávéport használ. A doboz kávé **750 g**.',
      question: 'Hány **napra elég** egy doboz kávé?',
      visual: {
        type: 'formula',
        formula: '750 g / (18 × 12 g) = ?',
        variables: []
      },
      options: ['2 nap', '3 nap', '4 nap', '5 nap'],
      answer: '3 nap',
      keywords: ['osztás', 'mértékegység'],
      solution: `Napi fogyasztás: $18 \\cdot 12 = 216$ g.

$750 / 216 \\approx 3{,}47$. **3 teljes napra elég.**`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '2.3',
      title: 'Lépésszámláló — megtett út műveletsora',
      difficulty: 4,
      scenario: 'Egy futó sportórája egyenletes tempójú edzés közben két adatot rögzített (lásd a táblázatot). A futó ugyanezzel a tempóval **1,5 órán** (90 percen) keresztül fut.',
      question: 'Melyik műveletsor adja meg, hogy hány kilométert tesz meg 1,5 óra alatt?',
      visual: {
        type: 'table',
        caption: 'A sportóra adatai',
        headers: ['Mért adat', 'Érték'],
        rows: [
          ['Lépések száma kilométerenként', '1 600 lépés'],
          ['Lépések száma 20 percenként', '3 200 lépés']
        ]
      },
      options: [
        '3200 : 20 · 90 : 1600',
        '3200 · 20 : 90 : 1600',
        '1600 : 3200 · 90 : 20',
        '3200 : 1600 · 20 : 90'
      ],
      answer: '3200 : 20 · 90 : 1600',
      keywords: ['műveletsor', 'arányszámítás', 'lépésszámláló'],
      solution: `Bontsuk lépésekre a számítást:
1. **1 perc alatt megtett lépések száma:** $3200 : 20$ ($= 160$ lépés/perc).
2. **90 perc (1,5 óra) alatt megtett lépések:** $(3200 : 20) \\cdot 90$ ($= 14\\,400$ lépés).
3. **Megtett távolság kilométerben** (1600 lépés = 1 km):
$$3200 : 20 \\cdot 90 : 1600 = 9\\text{ km}$$

*A harmadik opció fordítva osztja el a lépésszámokat, a negyedik pedig a 20 és a 90 perc arányát cseréli fel.*`
    }
  }
};
