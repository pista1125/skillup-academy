export default {
  id: 'A-K-31',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Melyik dobozba fér több kocka?',
      difficulty: 5,
      scenario: 'Két dobozba **1 cm élű** kis kockákat pakolunk. A **kék** doboz kocka alakú, éle **4 cm**. A **piros** doboz **5 cm** hosszú, **4 cm** széles és **3 cm** magas.',
      question: 'Melyik dobozba fér több kis kocka, és **mennyivel** több?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék doboz (kocka)',
            formula: '4 cm × 4 cm × 4 cm'
          },
          {
            label: 'Piros doboz (téglatest)',
            formula: '5 cm × 4 cm × 3 cm'
          }
        ]
      },
      options: [
        'A kékbe, 4 kockával több',
        'A pirosba, 4 kockával több',
        'A kékbe, 8 kockával több',
        'Egyenlő sok fér beléjük'
      ],
      answer: 'A kékbe, 4 kockával több',
      keywords: ['térfogat', 'egységkocka', 'összehasonlítás'],
      solution: `Számoljuk ki, hány 1 cm élű kocka fér az egyes dobozokba!

- **Kék doboz:** egy rétegben 4 · 4 = 16 kocka, 4 rétegben 16 · 4 = **64 kocka**.
- **Piros doboz:** egy rétegben 5 · 4 = 20 kocka, 3 rétegben 20 · 3 = **60 kocka**.

A különbség: 64 − 60 = **4 kocka**, tehát **a kékbe fér 4 kockával több**.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.3',
      title: 'Melyik nagyobb? — térfogat',
      difficulty: 6,
      scenario: 'Egy kocka éle **6 cm**, egy téglatest mérete **4 × 5 × 9 cm**.',
      question: 'Melyiknek nagyobb a térfogata és mennyivel?',
      visual: {
        type: 'comparison',
        a: 6,
        b: 4,
        unit: 'cm'
      },
      answer: 'A kockáé 36 cm³-rel nagyobb',
      keywords: ['térfogat', 'összehasonlítás'],
      solution: `$V_{kocka} = 6^3 = 216$ cm³.

$V_{téglatest} = 4 \\cdot 5 \\cdot 9 = 180$ cm³.

Különbség: $216 - 180 = \\mathbf{36}$ cm³. A **kocka** nagyobb.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Esővízgyűjtő tartályok összehasonlítása',
      difficulty: 6,
      scenario: 'Kétféle esővízgyűjtő tartály közül választanak. Az **A tartály** henger alakú, belső átmérője **80 cm**, magassága **120 cm**. A **B tartály** négyzet alapú hasáb, belső alapéle **70 cm**, magassága **120 cm**. ($\\pi \\approx 3{,}14$)',
      question: 'Melyik tartályba fér több víz, és **körülbelül hány literrel** több?',
      visual: {
        type: 'cylinder',
        dLabel: 'd = 80 cm',
        hLabel: 'm = 120 cm',
        label: 'A tartály (henger) — B tartály: 70 × 70 × 120 cm'
      },
      options: [
        'Az A tartályba, kb. 15 literrel több',
        'A B tartályba, kb. 15 literrel több',
        'Az A tartályba, kb. 1824 literrel több',
        'A B tartályba, kb. 287 literrel több'
      ],
      answer: 'Az A tartályba, kb. 15 literrel több',
      keywords: ['henger', 'hasáb', 'térfogat', 'liter'],
      solution: `Váltsuk a méreteket deciméterre ($1\\text{ dm}^3 = 1\\text{ liter}$):

- **A tartály (henger):** $r = 40\\text{ cm} = 4\\text{ dm}$, $m = 12\\text{ dm}$.
  $V_A = r^2 \\pi m \\approx 4^2 \\cdot 3{,}14 \\cdot 12 = 192 \\cdot 3{,}14 = 602{,}88\\text{ liter}$.
- **B tartály (hasáb):** $a = 7\\text{ dm}$, $m = 12\\text{ dm}$.
  $V_B = 7^2 \\cdot 12 = 49 \\cdot 12 = 588\\text{ liter}$.

**Különbség:** $602{,}88 - 588 = 14{,}88 \\approx \\mathbf{15\\text{ literrel}}$ több fér az **A tartályba**.

*Az 1824 literes hiba akkor adódik, ha a henger térfogatánál sugár helyett az $8\\text{ dm}$-es átmérővel számolunk.*`
    }
  }
};
