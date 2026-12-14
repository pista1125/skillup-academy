export default {
  id: 'A-T-05',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Képeslap kerülete',
      difficulty: 1,
      scenario: 'Bence egy téglalap alakú képeslap szélét színes szalaggal díszíti körbe. A lap **12 cm** hosszú és **8 cm** széles.',
      question: 'Mekkora a képeslap **kerülete**?',
      visual: {
        type: 'rectangle',
        widthM: 12,
        heightM: 8,
        unit: 'cm',
        label: 'képeslap',
        fill: '#fef3c7'
      },
      options: ['20 cm', '32 cm', '40 cm', '96 cm'],
      answer: '40 cm',
      keywords: ['kerület', 'téglalap'],
      solution: `A téglalap kerületéhez összeadjuk mind a négy oldalának hosszát:

12 + 8 + 12 + 8 = **40 cm**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Téglalap kerülete — origami',
      difficulty: 1,
      scenario: 'Egy origami papírlap **6 cm** hosszú és **4 cm** széles.',
      question: 'Mekkora a papírlap **kerülete**?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 4,
        label: 'papír',
        fill: '#ffe8b0',
        unit: 'cm'
      },
      options: ['10 cm', '20 cm', '24 cm', '14 cm'],
      answer: '20 cm',
      keywords: ['kerület', 'téglalap'],
      solution: `**Lépések:**

1. Képlet: $K = 2 \\cdot (a + b)$.
2. Behelyettesítés: $K = 2 \\cdot (6 + 4) = 2 \\cdot 10$.
3. Eredmény: $K = \\mathbf{20}$ cm.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Kerékpárkerék kerülete',
      difficulty: 2,
      scenario: 'Egy kerékpár kerekének sugara **30 cm**. Számolj $\\pi \\approx 3{,}14$ közelítő értékkel!',
      question: 'Mekkora utat tesz meg a kerékpár egyetlen teljes kerékfordulat alatt?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5.4,
        shapes: [
          {
            kind: 'circle',
            c: [3, 2.7],
            r: 2.1,
            fill: '#f8fafc',
            stroke: '#1e40af'
          },
          {
            kind: 'point',
            at: [3, 2.7],
            color: '#0f172a'
          },
          {
            kind: 'line',
            from: [3, 2.7],
            to: [5.1, 2.7],
            color: '#ef4444',
            width: 2.2
          },
          {
            kind: 'dim',
            from: [3, 2.7],
            to: [5.1, 2.7],
            text: 'r = 30 cm',
            offset: 0.4
          }
        ]
      },
      options: ['94,2 cm', '188,4 cm', '376,8 cm', '2826 cm'],
      answer: '188,4 cm',
      keywords: ['kör kerülete', 'sugár', 'pi'],
      solution: `Egy teljes fordulat alatt megtett út a kör kerületével egyenlő:
$K = 2 \\cdot r \\cdot \\pi = 2 \\cdot 30 \\cdot 3{,}14 = 60 \\cdot 3{,}14 = \\mathbf{188{,}4}$ cm.

*A 94,2 cm a $r \\cdot \\pi$ (a 2-es szorzó kimaradt), a 2826 pedig a kör területe cm²-ben.*`
    }
  }
};
