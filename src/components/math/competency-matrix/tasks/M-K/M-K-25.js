export default {
  id: 'M-K-25',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '3.2',
      title: 'Esővízgyűjtő hordó a kertben',
      difficulty: 7,
      scenario: 'A kertben álló **200 literes** hordóban reggel **85 liter** esővíz volt. A táblázat mutatja, hogyan változott a víz mennyisége a nap folyamán.',
      question: 'Hány liter víz **hiányzik még** este ahhoz, hogy a 200 literes hordó teljesen tele legyen?',
      visual: {
        type: 'table',
        caption: 'A hordó vízmennyiségének változása',
        headers: ['Esemény', 'Víz mennyisége'],
        rows: [
          ['Kezdeti víz', '85 liter'],
          ['Reggeli öntözés', '6 kanna (5 liter/kanna)'],
          ['Délutáni eső', '45 liter érkezett'],
          ['Esti öntözés', '4 vödör (10 liter/vödör)']
        ]
      },
      options: ['60 liter', '100 liter', '140 liter', '160 liter'],
      answer: '140 liter',
      keywords: ['űrtartalom', 'többlépéses', 'maradék'],
      solution: `Követjük a víz mennyiségét lépésről lépésre!
1. Reggeli öntözés: 6 · 5 = 30 liter elment → 85 − 30 = **55 liter** maradt.
2. Délutáni eső: 55 + 45 = **100 liter** lett benne.
3. Esti öntözés: 4 · 10 = 40 liter elment → 100 − 40 = **60 liter** maradt este a hordóban.

Ahhoz, hogy a 200 literes hordó tele legyen, még 200 − 60 = **140 liter** víz hiányzik.

*Vigyázz: a 60 liter az, amennyi este a hordóban maradt — a kérdés azt kérdezi, mennyi hiányzik még!*`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '3.2',
      title: 'Medence — vízszint változás',
      difficulty: 6,
      scenario: 'Egy medence térfogata **36 m³**. A feltöltő csap **9 L/perc**, a leeresztő csap **3 L/perc**. Mindkettő nyitva van.',
      question: 'Hány **óra** alatt telik meg a medence (üresből)?',
      visual: {
        type: 'pool',
        volumeM3: 36,
        flowLmin: 6,
        label: 'Nettó feltöltés: 6 L/perc'
      },
      options: ['50 óra', '75 óra', '100 óra', '120 óra'],
      answer: '100 óra',
      keywords: ['térfogat', 'arány', 'munkaidő'],
      solution: `Nettó: $9 - 3 = 6$ L/perc. $36$ m³ $= 36\\,000$ L.

Perc: $36000 / 6 = 6000$. Óra: $6000 / 60 = \\mathbf{100}$.`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Esővízgyűjtő tartály a záporban',
      difficulty: 6,
      scenario: 'Egy henger alakú kerti esővízgyűjtő tartály belső **átmérője 1 m**, **magassága 1,2 m**, és jelenleg **30 cm** magasan áll benne a víz. Egy zápor során a tartályba vezetett **25 m²**-es tetőről minden négyzetméterre **30 liter** esővíz esik ($\\pi \\approx 3{,}14$).',
      question: 'Megtelik-e a tartály a zápor végére, és hány liter hely marad benne (vagy hány liter folyik túl)?',
      visual: {
        type: 'cylinder',
        dLabel: 'd = 1 m',
        hLabel: '1,2 m',
        label: 'Jelenlegi vízszint: 30 cm'
      },
      options: [
        'Nem telik meg, 162 liter hely marad',
        'Nem telik meg, 192 liter hely marad',
        'Nem telik meg, 2 076 liter hely marad',
        'Megtelik, 43,5 liter folyik túl'
      ],
      answer: 'Megtelik, 43,5 liter folyik túl',
      keywords: ['henger térfogata', 'mértékegység-átváltás', 'összehasonlítás'],
      solution: `1. **Tartály sugara és szabad magassága:**
   $r = 1 : 2 = 0{,}5 \\text{ m}$,
   $h_{\\text{szabad}} = 1{,}2 - 0{,}3 = 0{,}9 \\text{ m}$.
2. **Szabad térfogat (literben):**
   $$V_{\\text{szabad}} = \\pi \\cdot r^2 \\cdot h_{\\text{szabad}} \\approx 3{,}14 \\cdot 0{,}5^2 \\cdot 0{,}9 = 3{,}14 \\cdot 0{,}25 \\cdot 0{,}9 = 0{,}7065 \\text{ m}^3 = 706{,}5 \\text{ liter.}$$
3. **A tetőről beérkező esővíz:**
   $$25 \\cdot 30 = 750 \\text{ liter.}$$
4. **Összehasonlítás:**
   $$750 - 706{,}5 = \\mathbf{43{,}5 \\text{ liter}}$$
   víz folyik túl, tehát a tartály **megtelik**.

*A 192 liter a meglévő 30 cm víz elhagyásából ($942 - 750$), a 2 076 liter pedig az átmérő és a sugár összekeveréséből ($r = 1$ m) adódik.*`
    }
  }
};
