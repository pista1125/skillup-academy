export default {
  id: 'A-A-33',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '2.4',
      title: 'Masni az ajándékdobozon',
      difficulty: 6,
      scenario: 'Egy kocka alakú ajándékdoboz éle **10 cm**. A szalagot kétszer tekerjük körbe rajta keresztben (egyszer hosszában, egyszer széltében, mindkétszer átmegy a doboz tetején és alján), és a masnira még **20 cm** kell.',
      question: 'Milyen hosszú szalag kell összesen?',
      options: ['60 cm', '80 cm', '1 m', '1 m 20 cm'],
      answer: '1 m',
      keywords: ['kocka', 'él', 'hosszúság'],
      solution: `Egy körbetekerés a doboz tetején, egyik oldalán, alján és másik oldalán megy végig: 4 · 10 = **40 cm**.

Két körbetekerés: 2 · 40 = **80 cm**.

A masnival: 80 + 20 = **100 cm = 1 m**.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Ajándékcsomag borítása',
      difficulty: 5,
      scenario: 'Egy **téglatest** ajándékdoboz mérete **20 cm × 10 cm × 5 cm**. A teljes felületét csomagolópapírral borítjuk.',
      question: 'Mekkora csomagolópapír-felület kell?',
      visual: {
        type: 'box3d',
        box: {
          l: 20,
          w: 10,
          h: 5
        },
        cubeEdge: 5,
        unit: 'cm'
      },
      options: ['350 cm²', '500 cm²', '700 cm²', '1000 cm²'],
      answer: '700 cm²',
      keywords: ['felszín', 'téglatest'],
      solution: `$A = 2(20 \\cdot 10 + 10 \\cdot 5 + 5 \\cdot 20)$

$A = 2(200 + 50 + 100) = 2 \\cdot 350 = \\mathbf{700}$ cm².`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.4',
      title: 'Csomagolópapír ráhagyással',
      difficulty: 5,
      scenario: 'Egy téglatest alakú doboz élei **30 cm**, **20 cm** és **10 cm**. A becsomagoláshoz a doboz felszínénél **15%**-kal több papír kell.',
      question: 'Mennyi csomagolópapírra van szükség?',
      visual: {
        type: 'box3d',
        box: {
          l: 30,
          w: 20,
          h: 10
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['1265 cm²', '2200 cm²', '2530 cm²', '6900 cm²'],
      answer: '2530 cm²',
      keywords: ['felszín', 'téglatest', 'százalék'],
      solution: `**Felszín:** $A = 2 \\cdot (30 \\cdot 20 + 30 \\cdot 10 + 20 \\cdot 10) = 2 \\cdot 1100 = 2200$ cm².

**+15%:** $2200 \\cdot 1{,}15 = \\mathbf{2530}$ cm².

*A 6900 a térfogat ($6000$ cm³) 15%-kal megnövelve — az nem felület.*`
    }
  }
};
