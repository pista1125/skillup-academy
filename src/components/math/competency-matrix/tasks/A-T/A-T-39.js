export default {
  id: 'A-T-39',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Kis kockák a dobozban',
      difficulty: 3,
      scenario: 'Egy doboz **5 cm** hosszú, **2 cm** széles és **3 cm** magas. Teljesen megtöltjük **1 cm** élű kis kockákkal.',
      question: 'Hány kis kocka fér a dobozba?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 2,
          h: 3
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['10 db', '15 db', '25 db', '30 db'],
      answer: '30 db',
      keywords: ['térfogat', 'egységkocka', 'rétegek'],
      solution: `Az alján egy rétegben 5 · 2 = **10 db** kis kocka fér el.

A doboz 3 cm magas, ezért 3 ilyen réteg fér bele:

10 · 3 = **30 db** kis kocka.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '1.1',
      title: 'Akvárium térfogata',
      difficulty: 2,
      scenario: 'Egy akvárium **40 cm × 20 cm × 25 cm** méretű téglatest.',
      question: 'Mekkora a térfogata?',
      visual: {
        type: 'box3d',
        box: {
          l: 40,
          w: 20,
          h: 25
        },
        unit: 'cm'
      },
      options: ['85 cm³', '1000 cm³', '20 000 cm³', '60 000 cm³'],
      answer: '20 000 cm³',
      keywords: ['térfogat', 'téglatest', 'akvárium'],
      solution: `**Lépések:**

1. Képlet: $V = a \\cdot b \\cdot c$.
2. Behelyettesítés: $V = 40 \\cdot 20 \\cdot 25$.
3. $40 \\cdot 20 = 800$, majd $800 \\cdot 25 = \\mathbf{20\\,000}$ cm³.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.5',
      title: 'Akvárium űrtartalma literben',
      difficulty: 3,
      scenario: 'Egy téglatest alakú akvárium belső méretei **60 cm × 30 cm × 40 cm**.',
      question: 'Hány **liter** víz fér az akváriumba, ha színültig töltik?',
      visual: {
        type: 'box3d',
        box: {
          l: 60,
          w: 30,
          h: 40
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['7,2 liter', '72 liter', '130 liter', '720 liter'],
      answer: '72 liter',
      keywords: ['téglatest', 'térfogat', 'űrtartalom', 'mértékegység-váltás'],
      solution: `Mivel $1\\text{ liter} = 1\\text{ dm}^3$, érdemes a méreteket deciméterre váltani:

$60\\text{ cm} = 6\\text{ dm}$, $30\\text{ cm} = 3\\text{ dm}$, $40\\text{ cm} = 4\\text{ dm}$.

$V = 6 \\cdot 3 \\cdot 4 = 72\\text{ dm}^3 = \\mathbf{72}$ liter.

*Másik út:* $60 \\cdot 30 \\cdot 40 = 72\\,000\\text{ cm}^3$, és $72\\,000 : 1000 = 72$ liter.`
    }
  }
};
