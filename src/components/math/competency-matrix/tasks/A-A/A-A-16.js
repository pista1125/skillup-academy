export default {
  id: 'A-A-16',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Hány liter fér az akváriumba?',
      difficulty: 4,
      scenario: 'Egy **1 dm** élű kockába pontosan **1 liter** víz fér. Az akvárium belseje **5 dm** hosszú, **3 dm** széles és **2 dm** magas.',
      question: 'Hány liter víz fér a tele akváriumba?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 3,
          h: 2
        },
        cubeEdge: 1,
        unit: 'dm'
      },
      options: ['10 liter', '15 liter', '30 liter', '60 liter'],
      answer: '30 liter',
      keywords: ['térfogat', 'liter', 'egységkocka'],
      solution: `Gondolj 1 dm élű kockákra!

Az alján egy rétegben 5 · 3 = **15 kocka** fér el. Két réteg fér egymásra: 15 · 2 = **30 kocka**.

Mindegyik 1 liter, tehát **30 liter** víz fér bele.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Akvárium térfogata',
      difficulty: 3,
      scenario: 'Egy téglatest akvárium mérete **60 cm × 30 cm × 40 cm**.',
      question: 'Mennyi **víz** fér bele, ha telitöltjük (literben)?',
      visual: {
        type: 'box3d',
        box: {
          l: 60,
          w: 30,
          h: 40
        },
        cubeEdge: 10,
        unit: 'cm'
      },
      options: ['36 l', '48 l', '72 l', '90 l'],
      answer: '72 l',
      keywords: ['térfogat', 'átváltás'],
      solution: '$V = 60 \\cdot 30 \\cdot 40 = 72\\,000$ cm³ $= \\mathbf{72}$ l.'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Víz az akváriumban',
      difficulty: 4,
      scenario: 'Egy akvárium belső méretei: **60 cm** hosszú, **30 cm** széles, **40 cm** magas. A vizet úgy töltik bele, hogy a vízszint **5 cm**-rel a perem alatt maradjon.',
      question: 'Hány liter víz van az akváriumban?',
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
      options: ['54 liter', '63 liter', '72 liter', '630 liter'],
      answer: '63 liter',
      keywords: ['térfogat', 'téglatest', 'mértékegység-átváltás'],
      solution: `A víz magassága: $40 - 5 = 35$ cm.

$V = 60 \\cdot 30 \\cdot 35 = 63\\,000$ cm³ $= 63$ dm³ $= \\mathbf{63}$ liter.

*A 72 liter a teljes akvárium térfogata.*`
    }
  }
};
