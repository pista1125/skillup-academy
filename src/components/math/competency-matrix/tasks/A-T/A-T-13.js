export default {
  id: 'A-T-13',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Fali csempe területe',
      difficulty: 2,
      scenario: 'Egy téglalap alakú fali csempe **8 cm** hosszú és **6 cm** széles.',
      question: 'Mekkora egy csempe **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 8,
        heightM: 6,
        unit: 'cm',
        label: 'csempe',
        fill: '#e0f2fe'
      },
      options: ['14 cm²', '28 cm²', '42 cm²', '48 cm²'],
      answer: '48 cm²',
      keywords: ['terület', 'téglalap'],
      solution: `A téglalap területe a két oldal szorzata:

8 · 6 = **48 cm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Téglalap területe — csempe',
      difficulty: 1,
      scenario: 'Egy fürdőszobai csempe **8 cm** hosszú és **5 cm** széles.',
      question: 'Mekkora a csempe **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 8,
        heightM: 5,
        label: 'csempe',
        fill: '#b0d8ff',
        unit: 'cm'
      },
      options: ['13 cm²', '26 cm²', '40 cm²', '45 cm²'],
      answer: '40 cm²',
      keywords: ['terület', 'téglalap'],
      solution: `**Lépések:**

1. Képlet: $T = a \\cdot b$.
2. Behelyettesítés: $T = 8 \\cdot 5$.
3. Eredmény: $T = \\mathbf{40}$ cm².`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.5',
      title: 'Konyhapult területe dm²-ben',
      difficulty: 2,
      scenario: 'Egy téglalap alakú konyhapult felülete **2,4 m²**.',
      question: 'Hány **dm²** a konyhapult területe?',
      visual: {
        type: 'rectangle',
        widthM: 3,
        heightM: 0.8,
        unit: 'm',
        label: 'Konyhapult (2,4 m²)'
      },
      options: ['24 dm²', '240 dm²', '2400 dm²', '24 000 dm²'],
      answer: '240 dm²',
      keywords: ['mértékegység-átváltás', 'terület', 'négyzetdeciméter'],
      solution: `A hosszúság váltószáma $1\\text{ m} = 10\\text{ dm}$, ezért a terület váltószáma ennek a négyzete:
$1\\text{ m}^2 = 10^2\\text{ dm}^2 = 100\\text{ dm}^2$.

Így: $2{,}4\\text{ m}^2 = 2{,}4 \\cdot 100 = \\mathbf{240}$ dm².

*A 24 dm²-nél csak 10-zel szoroztunk (hosszúság-váltószám), a 2400-nál pedig 1000-rel (térfogat-váltószám).*`
    }
  }
};
