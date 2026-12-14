export default {
  id: 'M-K-38',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '3.5',
      title: 'Zsebpénz — melyik ajánlat jobb?',
      difficulty: 5,
      scenario: 'Dóra kétféle zsebpénz-ajánlat közül választhat **4 hétre**. Az **A ajánlatban** hetente **850 Ft**-ot kap. A **B ajánlatban** rögtön kap **1 000 Ft**-ot, és mellé hetente **650 Ft**-ot.',
      question: 'Melyik állítás **igaz** a 4 hét végén?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A ajánlat',
            formula: '4 hét × 850 Ft'
          },
          {
            label: 'B ajánlat',
            formula: '1 000 Ft + 4 hét × 650 Ft'
          }
        ]
      },
      options: [
        'Az A ajánlattal 200 Ft-tal többet kap.',
        'A B ajánlattal 200 Ft-tal többet kap.',
        'A B ajánlattal 800 Ft-tal többet kap.',
        'Mindkét ajánlattal pontosan ugyanannyit kap.'
      ],
      answer: 'A B ajánlattal 200 Ft-tal többet kap.',
      keywords: ['ajánlatok összehasonlítása', 'állítás értékelése'],
      solution: `Számoljuk ki mindkét ajánlat teljes összegét 4 hétre:
- A ajánlat: 4 · 850 = **3 400 Ft**
- B ajánlat: 1 000 + 4 · 650 = 1 000 + 2 600 = **3 600 Ft**

A B ajánlat 3 600 − 3 400 = **200 Ft-tal többet** ad.

*Vigyázz: a kezdő 1 000 Ft-ot csak egyszer kapja meg a B ajánlatban, nem minden héten!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Fizetésemelés — két ajánlat',
      difficulty: 7,
      scenario: 'Az alapfizetés **300 000 Ft**. **A cég**: először 8% emelés, majd a következő évben 7%. **B cég**: egyszerre 16% emelés.',
      question: 'Melyik cégnél magasabb a fizetés **2 év múlva**, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A cég',
            formula: '300000 × 1.08 × 1.07',
            result: '346 680 Ft'
          },
          {
            label: 'B cég',
            formula: '300000 × 1.16',
            result: '348 000 Ft'
          }
        ]
      },
      options: ['A, 1320 Ft', 'B, 1320 Ft', 'Ugyanannyi', 'B, 2640 Ft'],
      answer: 'B, 1320 Ft',
      keywords: ['százalékszámítás', 'több lépés', 'fizetés'],
      solution: `A: $300000 \\cdot 1{,}08 \\cdot 1{,}07 = 346\\,680$ Ft.

B: $300000 \\cdot 1{,}16 = 348\\,000$ Ft.

**B** magasabb, a különbség **1320 Ft**.`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Két állásajánlat éves bevétele',
      difficulty: 6,
      scenario: 'Dóra egy teljes évre (12 hónapra) két állásajánlat közül választhat. Az **A cég** havi **400 000 Ft**-ot kínál, plusz az év végén a teljes éves fizetés **15%-át** bónuszként. A **B cég** az első 6 hónapban havi **420 000 Ft**-ot, a második 6 hónapban pedig **10%-kal magasabb** havi bért fizet, bónusz nélkül.',
      question: 'Melyik ajánlat ad nagyobb éves bevételt, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A cég',
            formula: '12 × 400 000 Ft + 15% éves bónusz'
          },
          {
            label: 'B cég',
            formula: '6 × 420 000 Ft + 6 × (420 000 + 10%)'
          }
        ]
      },
      options: [
        'Az A cég ajánlata 228 000 Ft-tal több',
        'Az A cég ajánlata 480 000 Ft-tal több',
        'A B cég ajánlata 432 000 Ft-tal több',
        'A két ajánlat pontosan egyenlő'
      ],
      answer: 'Az A cég ajánlata 228 000 Ft-tal több',
      keywords: ['százalékszámítás', 'összehasonlítás', 'éves bevétel'],
      solution: `**A cég éves bevétele:**
- Alapbér: $12 \\cdot 400\\,000 = 4\\,800\\,000\\text{ Ft}$.
- Éves bónusz (15%): $4\\,800\\,000 \\cdot 0{,}15 = 720\\,000\\text{ Ft}$.
- Összesen: $4\\,800\\,000 + 720\\,000 = 5\\,520\\,000\\text{ Ft}$.

**B cég éves bevétele:**
- Első 6 hónap: $6 \\cdot 420\\,000 = 2\\,520\\,000\\text{ Ft}$.
- Második 6 hónap (+10%): $420\\,000 \\cdot 1{,}10 = 462\\,000\\text{ Ft/hó}$, így $6 \\cdot 462\\,000 = 2\\,772\\,000\\text{ Ft}$.
- Összesen: $2\\,520\\,000 + 2\\,772\\,000 = 5\\,292\\,000\\text{ Ft}$.

**Különbség:** $5\\,520\\,000 - 5\\,292\\,000 = \\mathbf{228\\,000\\text{ Ft}}$ az **A cég** javára.

*A „B cég 432 000 Ft-tal több” akkor jön ki, ha a 15%-os bónuszt csak egyetlen havi fizetésre számoljuk (60 000 Ft).*`
    }
  }
};
