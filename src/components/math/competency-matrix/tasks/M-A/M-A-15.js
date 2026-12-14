export default {
  id: 'M-A-15',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Limonádé poharakba töltése',
      difficulty: 3,
      scenario: 'Egy kancsóban **2 liter** (20 dl) limonádé van. Bori **6 darab**, egyenként **2 dl**-es poharat tölt meg vele színültig.',
      question: 'Hány deciliter limonádé marad a kancsóban?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kancsó limonádé',
            formula: '2 liter',
            result: '20 dl'
          },
          {
            label: 'Kitöltött poharak',
            formula: '6 · 2 dl',
            result: '? dl'
          }
        ]
      },
      options: ['6 dl', '8 dl', '10 dl', '12 dl'],
      answer: '8 dl',
      keywords: ['űrmérték', 'deciliter', 'szorzás', 'kivonás'],
      solution: `Először számoljuk ki, mennyi limonádé került a poharakba:
6 · 2 = **12 dl**.

A 2 liter összesen 20 dl, ezért a kancsóban maradt:
20 − 12 = **8 dl**.

*Vigyázz: a 12 dl a kitöltött mennyiség, a kérdés a maradékra vonatkozik!*`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Üdítő átöntése',
      difficulty: 4,
      scenario: 'Egy piknikre **3,6 liter** üdítőt viszünk, amit egyenlő mennyiségekben **2 dl-es** pohárba akarunk szétönteni.',
      question: 'Hány pohár üdítőt tudunk megtölteni?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Üdítő',
            formula: '3,6 L = 36 dl',
            result: '36 dl'
          },
          {
            label: '1 pohár',
            formula: '2 dl',
            result: '2 dl'
          }
        ]
      },
      options: ['9 pohár', '12 pohár', '18 pohár', '36 pohár'],
      answer: '18 pohár',
      keywords: ['mértékegység-átváltás', 'osztás'],
      solution: `**Átváltás, majd osztás:**

1. $3{,}6$ L = $36$ dl.
2. $36 \\div 2 = 18$ pohár.

**A helyes válasz: 18 pohár.**`
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Búzatermés a szántóföldön',
      difficulty: 4,
      scenario: 'Egy téglalap alakú szántóföld **400 m** hosszú és **150 m** széles. A területen hektáronként átlagosan **6,5 tonna** búza terem ($1\\text{ hektár} = 10\\,000\\text{ m}^2$). A betakarított búzát **13 tonna** teherbírású teherautóval szállítják el.',
      question: 'Hány fordulóval tudja a teherautó elszállítani az egész termést?',
      visual: {
        type: 'rectangle',
        widthM: 400,
        heightM: 150,
        unit: 'm',
        label: 'Szántóföld'
      },
      options: ['3 forduló', '4 forduló', '6 forduló', '30 forduló'],
      answer: '3 forduló',
      keywords: ['hektár', 'mértékegység-átváltás', 'terület'],
      solution: `**A szántóföld területe:**
$T = 400 \\cdot 150 = 60\\,000\\text{ m}^2$.

**Átváltás hektárra:**
$60\\,000 : 10\\,000 = 6\\text{ hektár}$.

**Összes búzatermés:**
$6 \\cdot 6{,}5 = 39\\text{ tonna}$.

**Fordulók száma:**
$39 : 13 = \\mathbf{3}$ forduló.

*A 30 forduló akkor jönne ki, ha 1 hektárt tévesen 1 000 m²-nek vennénk.*`
    }
  }
};
