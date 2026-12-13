export default {
  id: 'A-A-08',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '2.3',
      title: 'Kockatorony',
      difficulty: 4,
      scenario: 'Lili egyforma kockákból építményt rakott az asztalra. Ahol egy kocka áll, alatta mindig van egy másik kocka vagy az asztal.',
      question: 'Hány kockából építette Lili az építményt?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 1, 1],
          [1, 1, 0]
        ]
      },
      options: ['5', '6', '7', '8'],
      answer: '6',
      keywords: ['test', 'egységkocka', 'számlálás'],
      solution: `Számoljuk oszloponként!

- hátsó sor: 2 + 1 + 1 = 4 kocka (a bal hátsó oszlop 2 kocka magas)
- első sor: 1 + 1 = 2 kocka

Összesen 4 + 2 = **6 kocka**.

*A bal hátsó oszlop alsó kockáját nem látjuk teljesen, de ott kell lennie, különben a felső kocka nem állna meg.*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Labdák csomagolása',
      difficulty: 4,
      scenario: 'Egy **20 cm × 10 cm × 10 cm** méretű dobozba **5 cm élű** kocka alakú ajándékokat pakolunk.',
      question: 'Hány kocka fér a dobozba hézagmentesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 20,
          w: 10,
          h: 10
        },
        cubeEdge: 5,
        unit: 'cm'
      },
      options: ['8', '12', '16', '20'],
      answer: '16',
      keywords: ['térfogat', 'pakolás'],
      solution: `**Lépések:**

1. Hosszában: $20 \\div 5 = 4$ kocka.
2. Szélességében: $10 \\div 5 = 2$ kocka.
3. Magasságban: $10 \\div 5 = 2$ kocka.
4. Összesen: $4 \\cdot 2 \\cdot 2 = \\mathbf{16}$ kocka.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.4',
      title: 'Teniszlabdás henger',
      difficulty: 6,
      scenario: 'Három teniszlabdát egy henger alakú dobozban árulnak, egymás fölött. Egy labda átmérője **6,5 cm**, és a labdák pontosan kitöltik a doboz szélességét és magasságát.',
      question: 'Mekkora a doboz térfogata? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'cylinder',
        dLabel: 'd = 6,5 cm',
        hLabel: 'm = ?'
      },
      options: ['≈ 398 cm³', '≈ 647 cm³', '≈ 1294 cm³', '≈ 2587 cm³'],
      answer: '≈ 647 cm³',
      keywords: ['henger', 'térfogat', 'átmérő és sugár'],
      solution: `**Méretek:** $r = 6{,}5 : 2 = 3{,}25$ cm, $m = 3 \\cdot 6{,}5 = 19{,}5$ cm.

**Térfogat:** $V = r^2 \\pi \\cdot m \\approx 3{,}25^2 \\cdot 3{,}14 \\cdot 19{,}5 \\approx 10{,}56 \\cdot 3{,}14 \\cdot 19{,}5 \\approx \\mathbf{647}$ cm³.

*A 2587 cm³ akkor jön ki, ha a sugár helyett az átmérővel számolunk; a 398 cm³ a palást területe (nem térfogat).*`
    }
  }
};
