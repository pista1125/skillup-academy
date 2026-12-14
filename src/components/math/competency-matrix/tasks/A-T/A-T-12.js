export default {
  id: 'A-T-12',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Kiskockákból épített nagy kocka',
      difficulty: 3,
      scenario: 'Peti egyforma kis fakockákból összerakott egy **2 × 2 × 2**-es nagy kockát.',
      question: 'Hány kis fakockát használt fel összesen?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 2],
          [2, 2]
        ],
        front: true
      },
      options: ['4 db', '6 db', '8 db', '12 db'],
      answer: '8 db',
      keywords: ['kocka', 'egységkocka', 'térfogat'],
      solution: `Az alsó rétegben 2 · 2 = **4** kis kocka van.

Mivel 2 réteg áll egymáson, összesen 4 · 2 = **8 db** kis fakockát használt fel.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '1.1',
      title: 'Kocka térfogata',
      difficulty: 2,
      scenario: 'Egy kocka alakú ajándékdoboz éle **5 cm**.',
      question: 'Mekkora a doboz **térfogata**?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 5,
          h: 5
        },
        cubeEdge: 5,
        unit: 'cm'
      },
      options: ['15 cm³', '25 cm³', '75 cm³', '125 cm³'],
      answer: '125 cm³',
      keywords: ['térfogat', 'kocka'],
      solution: `**Lépések:**

1. Képlet: $V = a^3$.
2. $V = 5^3 = 5 \\cdot 5 \\cdot 5$.
3. Eredmény: $V = \\mathbf{125}$ cm³.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Konzervdoboz térfogata',
      difficulty: 3,
      scenario: 'Egy egyenes körhenger alakú konzervdoboz alapkörének sugara **5 cm**, magassága **10 cm**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
      question: 'Mekkora a konzervdoboz térfogata?',
      visual: {
        type: 'cylinder',
        rLabel: 'r = 5 cm',
        hLabel: 'm = 10 cm'
      },
      options: ['314 cm³', '785 cm³', '1570 cm³', '3140 cm³'],
      answer: '785 cm³',
      keywords: ['henger térfogata', 'alapkör', 'pi'],
      solution: `A henger térfogata az alapkör területének és a magasságnak a szorzata:
$V = r^2 \\cdot \\pi \\cdot m = 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785}$ cm³.

*A 314 cm³ a $2 \\cdot r \\cdot \\pi \\cdot m$ (palást felszíne cm²-ben), a 3140 cm³ pedig az átmérővel számolt téves eredmény.*`
    }
  }
};
