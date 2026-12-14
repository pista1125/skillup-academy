export default {
  id: 'A-T-19',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Doboz megtöltése kis kockákkal',
      difficulty: 4,
      scenario: 'Egy téglatest alakú doboz belseje **5 cm** hosszú, **2 cm** széles és **3 cm** magas.',
      question: 'Hány darab **1 cm élű** kis kocka fér a dobozba?',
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
      options: ['10 db', '20 db', '30 db', '36 db'],
      answer: '30 db',
      keywords: ['térfogat', 'téglatest', 'egységkocka'],
      solution: `Az alsó rétegbe 5 · 2 = **10** kis kocka fér el.

Mivel 3 réteg fér egymásra, összesen 10 · 3 = **30 db** kis kocka fér a dobozba.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '1.1',
      title: 'Téglatest térfogata — doboz',
      difficulty: 2,
      scenario: 'Egy téglatest alakú doboz méretei: **4 cm × 3 cm × 2 cm**.',
      question: 'Mekkora a doboz **térfogata**?',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 3,
          h: 2
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['9 cm³', '12 cm³', '24 cm³', '48 cm³'],
      answer: '24 cm³',
      keywords: ['térfogat', 'téglatest'],
      solution: `**Lépések:**

1. Képlet: $V = a \\cdot b \\cdot c$.
2. $V = 4 \\cdot 3 \\cdot 2 = \\mathbf{24}$ cm³.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.5',
      title: 'Akvárium űrtartalma literben',
      difficulty: 3,
      scenario: 'Egy téglatest alakú akvárium belső méretei **50 cm × 30 cm × 40 cm**. Tudjuk, hogy $1\\text{ liter} = 1\\text{ dm}^3$.',
      question: 'Hány **liter** víz fér az akváriumba színültig töltve?',
      visual: {
        type: 'box3d',
        box: {
          l: 50,
          w: 30,
          h: 40
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['6 liter', '60 liter', '600 liter', '6000 liter'],
      answer: '60 liter',
      keywords: ['téglatest térfogata', 'űrtartalom', 'liter'],
      solution: `Váltsuk át a méreteket deciméterbe ($10\\text{ cm} = 1\\text{ dm}$):
$50\\text{ cm} = 5\\text{ dm}$, $30\\text{ cm} = 3\\text{ dm}$, $40\\text{ cm} = 4\\text{ dm}$.

Az akvárium térfogata:
$V = 5 \\cdot 3 \\cdot 4 = 60\\text{ dm}^3 = \\mathbf{60}$ liter.

*(Ugyanez cm³-ből: $50 \\cdot 30 \\cdot 40 = 60\\,000\\text{ cm}^3$; mivel $1\\text{ dm}^3 = 1000\\text{ cm}^3$, osztunk 1000-rel.)*`
    }
  }
};
