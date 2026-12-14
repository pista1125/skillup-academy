export default {
  id: 'M-A-31',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Kerti hordó feltöltése',
      difficulty: 4,
      scenario: 'Egy kerti öntözőhordóba összesen **120 liter** víz fér. Most **30 liter** van benne, és a kerti csapból percenként **6 liter** víz folyik bele.',
      question: 'Hány perc alatt telik meg teljesen a hordó?',
      visual: {
        type: 'scale',
        min: 0,
        max: 120,
        step: 20,
        value: 30,
        unit: 'L',
        label: 'Jelenlegi vízszint a hordóban (teljesen: 120 L)'
      },
      options: ['12 perc', '15 perc', '20 perc', '25 perc'],
      answer: '15 perc',
      keywords: ['űrtartalom', 'osztás', 'skála'],
      solution: `Először nézzük meg, mennyi víz hiányzik még a hordóból:

- hiányzó víz: 120 − 30 = **90 liter**
- percenként 6 liter folyik bele: 90 : 6 = **15 perc**

*Vigyázz: a 20 perc akkor lenne igaz, ha üres hordót töltenénk (120 : 6 = 20), de már van benne 30 liter!*`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Medence feltöltése — 3.6 m³',
      difficulty: 4,
      scenario: 'Egy medence térfogata **3,6 m³**. A csapból **2 liter/perc** folyik.',
      question: 'Hány óra alatt telik meg?',
      visual: {
        type: 'pool',
        volumeM3: 3.6,
        flowLmin: 2
      },
      options: ['20 óra', '30 óra', '40 óra', '60 óra'],
      answer: '30 óra',
      keywords: ['mértékegység-átváltás', 'térfogat'],
      solution: '3.6 m³ = 3600 L. Perc: $\\dfrac{3600}{2} = 1800$. Óra: $\\dfrac{1800}{60} = 30$.'
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Hengeres tartály feltöltése — liter és m³',
      difficulty: 6,
      scenario: 'Egy henger alakú öntözőtartály alapjának sugara **1 m**, magassága **1,5 m** ($\\pi \\approx 3{,}14$). A teljesen üres tartályt egy szivattyúval **30 liter/perc** sebességgel töltik fel.',
      question: 'Hány perc alatt telik meg színültig a tartály?',
      visual: {
        type: 'cylinder',
        rLabel: 'r = 1 m',
        hLabel: 'm = 1,5 m',
        label: 'Öntözőtartály (30 L/perc)'
      },
      options: ['15,7 perc', '157 perc', '314 perc', '471 perc'],
      answer: '157 perc',
      keywords: ['henger', 'térfogat', 'mértékegység-átváltás', 'liter'],
      solution: `**A henger térfogata:**
$$V = r^2 \\cdot \\pi \\cdot m = 1^2 \\cdot 3{,}14 \\cdot 1{,}5 = 4{,}71\\text{ m}^3$$

**Átváltás literbe** ($1\\text{ m}^3 = 1000\\text{ liter}$):
$$4{,}71\\text{ m}^3 = 4710\\text{ liter}$$

**Feltöltési idő:**
$$4710 : 30 = \\mathbf{157}\\text{ perc}$$

*A 15,7 perc akkor jön ki, ha $1\\text{ m}^3 = 100\\text{ liter}$-rel váltunk; a 314 perc pedig, ha tévesen a $2r\\pi m$ palástképletet használjuk.*`
    }
  }
};
