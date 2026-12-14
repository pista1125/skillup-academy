export default {
  id: 'A-T-33',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Drótkocka éleinek hossza',
      difficulty: 3,
      scenario: 'Ádám pálcikákból egy **5 cm** élű kockát épít. Egy kockának **12** egyenlő hosszú éle van.',
      question: 'Összesen hány centiméter pálcikára van szüksége?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 5,
          h: 5
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['20 cm', '30 cm', '40 cm', '60 cm'],
      answer: '60 cm',
      keywords: ['kocka', 'élek száma', 'szorzás'],
      solution: `A kockának 12 éle van, és mindegyik 5 cm hosszú:

12 · 5 = **60 cm**.

Összesen **60 cm** pálcika kell a kockához.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '1.1',
      title: 'Kocka felszíne — játékkocka',
      difficulty: 2,
      scenario: 'Egy kocka alakú dobókocka éle **2 cm**.',
      question: 'Mekkora a **felszíne**?',
      visual: {
        type: 'box3d',
        box: {
          l: 2,
          w: 2,
          h: 2
        },
        cubeEdge: 2,
        unit: 'cm'
      },
      options: ['8 cm²', '12 cm²', '24 cm²', '48 cm²'],
      answer: '24 cm²',
      keywords: ['felszín', 'kocka'],
      solution: 'A kockának 6 egybevágó lapja van. Egy lap területe $2 \\cdot 2 = 4$ cm². Felszín: $6 \\cdot 4 = \\mathbf{24}$ cm².'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Kocka alakú ajándékdoboz felszíne',
      difficulty: 2,
      scenario: 'Egy szabályos kocka alakú ajándékdoboz éle **12 cm**. A doboz minden oldalát színes papírral vonják be (átfedés nélkül).',
      question: 'Mekkora a doboz felszíne?',
      visual: {
        type: 'box3d',
        box: {
          l: 12,
          w: 12,
          h: 12
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['144 cm²', '576 cm²', '864 cm²', '1728 cm²'],
      answer: '864 cm²',
      keywords: ['kocka', 'felszín', 'testek'],
      solution: `A kockának 6 egybevágó négyzetlapja van, így a felszíne:

$A = 6 \\cdot a^2 = 6 \\cdot 12^2 = 6 \\cdot 144 = \\mathbf{864}$ cm².

*A 144 cm² csak egyetlen lap területe, az 1728 cm³ pedig a kocka térfogata ($12^3$).*`
    }
  }
};
