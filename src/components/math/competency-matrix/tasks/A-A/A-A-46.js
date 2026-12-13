export default {
  id: 'A-A-46',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Tejesdobozok a kartonban',
      difficulty: 4,
      scenario: 'Egy kartonba **1 literes** tejesdobozokat pakoltak: egy rétegben **3 sor** van, soronként **4 doboz**, és **2 réteg** került egymásra.',
      question: 'Hány liter tej van a kartonban?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 2, 2, 2],
          [2, 2, 2, 2],
          [2, 2, 2, 2]
        ],
        front: false
      },
      options: ['9 liter', '12 liter', '24 liter', '36 liter'],
      answer: '24 liter',
      keywords: ['térfogat', 'rétegek', 'szorzás'],
      solution: `Egy rétegben: 3 · 4 = **12 doboz**.

Két rétegben: 12 · 2 = **24 doboz**.

Mindegyik 1 liter, tehát **24 liter** tej van a kartonban.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Medence térfogata',
      difficulty: 4,
      scenario: 'Egy téglatest alakú medence **4 m × 3 m × 1{,}5 m**.',
      question: 'Hány **liter** víz fér bele? ($1\\ m^3 = 1000\\ l$)',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 3,
          h: 1.5
        },
        cubeEdge: 1,
        unit: 'm'
      },
      options: ['9000 l', '12000 l', '18000 l', '24000 l'],
      answer: '18000 l',
      keywords: ['térfogat', 'átváltás'],
      solution: '$V = 4 \\cdot 3 \\cdot 1{,}5 = 18$ m³ $= \\mathbf{18000}$ l.'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.4',
      title: 'Felfújható medence',
      difficulty: 5,
      scenario: 'Egy henger alakú felfújható medence belső átmérője **3,6 m**. **0,8 m** magasan töltik fel vízzel.',
      question: 'Körülbelül hány liter víz van benne? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'cylinder',
        dLabel: '3,6 m',
        hLabel: '0,8 m'
      },
      options: ['≈ 814 liter', '≈ 8139 liter', '≈ 9043 liter', '≈ 32 556 liter'],
      answer: '≈ 8139 liter',
      keywords: ['henger', 'térfogat', 'liter'],
      solution: `$r = 1{,}8$ m.

$V = r^2 \\pi \\cdot m \\approx 1{,}8^2 \\cdot 3{,}14 \\cdot 0{,}8 = 3{,}24 \\cdot 3{,}14 \\cdot 0{,}8 \\approx 8{,}139$ m³.

$1$ m³ $= 1000$ liter → **≈ 8139 liter**.

*A ≈ 32 556 liter a sugár helyett az átmérővel számolva jön ki.*`
    }
  }
};
