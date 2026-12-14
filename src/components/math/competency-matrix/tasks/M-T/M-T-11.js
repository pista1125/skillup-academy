export default {
  id: 'M-T-11',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Kerékpártúra méterben',
      difficulty: 2,
      scenario: 'A hétvégi családi kerékpártúra **4 km 250 m** hosszú.',
      question: 'Hány **méter** ez összesen?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Túra hossza',
            formula: '4 km és 250 m',
            result: '? m'
          }
        ]
      },
      options: ['425 m', '4025 m', '4250 m', '4520 m'],
      answer: '4250 m',
      keywords: ['kilométer', 'méter', 'átváltás'],
      solution: `1 km = 1000 m, ezért 4 km = 4 · 1000 = **4000 m**.

4000 + 250 = **4250 m**.`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Mértékegység-átváltás — hossz',
      difficulty: 2,
      scenario: 'Egy kerékpáros versenytáv **3,5 km** hosszú.',
      question: 'Hány **méter** ez?',
      visual: {
        type: 'formula',
        formula: '1 km = 1000 m',
        variables: [
          {
            name: 'km',
            desc: 'kilométer'
          },
          {
            name: 'm',
            desc: 'méter'
          }
        ],
        example: {
          'távolság_km': 3.5
        }
      },
      options: ['35 m', '350 m', '3 500 m', '35 000 m'],
      answer: '3 500 m',
      keywords: ['mértékegység-átváltás', 'hossz'],
      solution: `**Átváltás:**

$$3{,}5\\ \\text{km} = 3{,}5 \\cdot 1000 = 3500\\ \\text{m}.$$

**A helyes válasz: 3 500 m.**`
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Hektár és négyzetméter',
      difficulty: 3,
      scenario: 'Egy nemzeti park új védett rétjének területe **2,4 hektár** (ha). Tudjuk, hogy $1\\text{ ha} = 10\\,000\\text{ m}^2$.',
      question: 'Hány négyzetméter ez a terület?',
      options: ['24 000 m²', '2 400 m²', '240 000 m²', '240 m²'],
      answer: '24 000 m²',
      keywords: ['mértékegység-átváltás', 'hektár', 'terület'],
      solution: `Mivel $1\\text{ ha} = 10\\,000\\text{ m}^2$, a hektárban megadott értéket $10\\,000$-rel szorozzuk:

$2{,}4 \\cdot 10\\,000 = \\mathbf{24\\,000}\\text{ m}^2$.

*Gyakori hiba az $1\\text{ ha} = 1000\\text{ m}^2$ váltószám használata, amely 2 400 m²-t adna.*`
    }
  }
};
