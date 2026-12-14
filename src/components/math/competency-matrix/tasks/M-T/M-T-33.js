export default {
  id: 'M-T-33',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '1.4',
      title: 'Padló a gyerekszobában',
      difficulty: 2,
      scenario: 'A gyerekszoba padlója téglalap alakú: **6 m** hosszú és **4 m** széles.',
      question: 'Mekkora a szoba **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 4,
        label: 'gyerekszoba',
        fill: '#dbeafe',
        unit: 'm'
      },
      options: ['10 m²', '20 m²', '24 m²', '28 m²'],
      answer: '24 m²',
      keywords: ['terület', 'téglalap'],
      solution: `A téglalap területét a két szomszédos oldal szorzatával számoljuk ki:

6 · 4 = **24 m²**.

*A 20 m a szoba kerülete (6 + 4 + 6 + 4).*`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '1.3',
      title: 'Téglalap területe — szoba',
      difficulty: 2,
      scenario: 'Egy téglalap alakú szoba **7 m hosszú** és **4 m széles**.',
      question: 'Mekkora a szoba **alapterülete**?',
      visual: {
        type: 'rectangle',
        width: 7,
        height: 4,
        unit: 'm',
        label: 'Szoba'
      },
      options: ['11 m²', '22 m²', '28 m²', '32 m²'],
      answer: '28 m²',
      keywords: ['terület', 'téglalap'],
      solution: '$T = 7 \\cdot 4 = \\mathbf{28}$ m².'
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '1.4',
      title: 'Henger alakú fémdoboz térfogata',
      difficulty: 4,
      scenario: 'Egy henger alakú tárolódoboz alaplapjának sugara **5 cm**, magassága **10 cm**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
      question: 'Mekkora a fémdoboz térfogata?',
      visual: {
        type: 'cylinder',
        rLabel: 'r = 5 cm',
        hLabel: 'm = 10 cm'
      },
      options: ['157 cm³', '314 cm³', '785 cm³', '1570 cm³'],
      answer: '785 cm³',
      keywords: ['henger', 'térfogat', 'behelyettesítés'],
      solution: `A henger térfogata $V = r^2 \\cdot \\pi \\cdot m$:
$$V = 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785\\text{ cm}^3}$$

*A 314 cm³ a henger palástjának területe ($2 \\cdot r \\cdot \\pi \\cdot m$), a 157 cm³ pedig akkor adódik, ha elfelejtjük négyzetre emelni a sugarat.*`
    }
  }
};
