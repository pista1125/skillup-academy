export default {
  id: 'A-T-06',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Színes papírlap területe',
      difficulty: 2,
      scenario: 'Anna egy **9 cm** hosszú és **4 cm** széles téglalap alakú színes papírlapot vágott ki.',
      question: 'Mekkora a papírlap **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 9,
        heightM: 4,
        unit: 'cm',
        label: 'papírlap',
        fill: '#fde68a'
      },
      options: ['13 cm²', '26 cm²', '36 cm²', '40 cm²'],
      answer: '36 cm²',
      keywords: ['terület', 'téglalap'],
      solution: `A téglalap területét úgy kapjuk meg, hogy összeszorozzuk a két szomszédos oldalát:

9 · 4 = **36 cm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Pizzaszelet — téglalap területe',
      difficulty: 2,
      scenario: 'Egy pizzériában egy szögletes pizzaszelet **15 cm** hosszú és **8 cm** széles.',
      question: 'Mekkora a szelet **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 15,
        heightM: 8,
        label: 'pizza',
        fill: '#ffd28a',
        unit: 'cm'
      },
      options: ['23 cm²', '46 cm²', '120 cm²', '150 cm²'],
      answer: '120 cm²',
      keywords: ['terület', 'téglalap'],
      solution: `**Lépések:**

1. Képlet: $T = a \\cdot b$.
2. Behelyettesítés: $T = 15 \\cdot 8$.
3. Eredmény: $T = \\mathbf{120}$ cm².`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Kerek pizza területe',
      difficulty: 3,
      scenario: 'Egy kerek pizza **átmérője 20 cm**. Számolj $\\pi \\approx 3{,}14$ közelítő értékkel!',
      question: 'Mekkora a pizza területe?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5.4,
        shapes: [
          {
            kind: 'circle',
            c: [3, 2.7],
            r: 2.1,
            fill: '#fef3c7',
            stroke: '#b45309'
          },
          {
            kind: 'line',
            from: [0.9, 2.7],
            to: [5.1, 2.7],
            color: '#dc2626',
            width: 2.2
          },
          {
            kind: 'point',
            at: [3, 2.7],
            color: '#0f172a'
          },
          {
            kind: 'dim',
            from: [0.9, 2.7],
            to: [5.1, 2.7],
            text: 'd = 20 cm',
            offset: 0.45
          }
        ]
      },
      options: ['62,8 cm²', '314 cm²', '628 cm²', '1256 cm²'],
      answer: '314 cm²',
      keywords: ['kör területe', 'átmérő', 'sugár'],
      solution: `Először megkeressük a sugarat: $r = d : 2 = 20 : 2 = 10$ cm.

A kör területe:
$T = r^2 \\cdot \\pi = 10^2 \\cdot 3{,}14 = 100 \\cdot 3{,}14 = \\mathbf{314}$ cm².

*Az 1256 cm² akkor jön ki, ha a sugár helyett az átmérőt ($20^2$) helyettesítjük be; a 62,8 pedig a kerület cm-ben.*`
    }
  }
};
