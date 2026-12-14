export default {
  id: 'H-K-34',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.6',
      title: 'Anya és Emma életkora',
      difficulty: 7,
      scenario: 'Anya most **24 évvel idősebb** Emmánál. **4 év múlva** anya pontosan **3-szor** annyi idős lesz, mint Emma.',
      question: 'Hány éves Emma **most**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'Anya 24 évvel idősebb Emmánál'
          },
          {
            label: '4 év múlva',
            formula: 'Anya = 3 · Emma életkora'
          }
        ]
      },
      options: ['6 éves', '8 éves', '10 éves', '12 éves'],
      answer: '8 éves',
      keywords: ['életkor', 'korkülönbség', 'nyitott mondat'],
      solution: `A korkülönbség soha nem változik: 4 év múlva is **24 év** lesz köztük.

4 év múlva anya életkora 3 egyforma rész, Emmáé 1 rész. A különbségük 3 − 1 = **2 rész**, ami 24 év:
- 1 rész = 24 : 2 = **12 év** (ennyi idős lesz Emma 4 év múlva).
- Most Emma 4 évvel fiatalabb: 12 − 4 = **8 éves**.

Ellenőrzés: most Emma 8, anya 8 + 24 = 32 éves. 4 év múlva Emma 12, anya 36 éves, és 3 · 12 = 36.

*Vigyázz: a 12 év Emma életkora 4 év múlva — ne felejtsd el levonni belőle a 4 évet!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Családfa — apa és fia',
      difficulty: 6,
      scenario: 'Az apa **jelenleg 36 évvel idősebb** a fiánál. **4 év múlva** az apa háromszor annyi idős lesz, mint a fia.',
      question: 'Hány évesek **most**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'A = F + 36',
            result: ''
          },
          {
            label: '4 év múlva',
            formula: 'A + 4 = 3(F + 4)',
            result: ''
          }
        ]
      },
      options: ['F=10, A=46', 'F=12, A=48', 'F=14, A=50', 'F=16, A=52'],
      answer: 'F=14, A=50',
      keywords: ['egyenlet', 'életkor'],
      solution: '$F + 36 + 4 = 3F + 12$ → $F = 14$, $A = 50$.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Anya és lánya — két időpontban',
      difficulty: 5,
      scenario: 'Dóra édesanyja jelenleg **3-szor olyan idős**, mint Dóra. **6 év múlva** az édesanya már csak **2,5-szer** lesz idősebb Dóránál.',
      question: 'Hány éves lesz Dóra **6 év múlva**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'Anya = 3 · Dóra',
            result: 'x és 3x'
          },
          {
            label: '6 év múlva',
            formula: 'Anya + 6 = 2,5 · (Dóra + 6)',
            result: 'x + 6 = ?'
          }
        ]
      },
      options: ['12 éves', '18 éves', '24 éves', '30 éves'],
      answer: '24 éves',
      keywords: ['egyenlet', 'életkoros feladat', 'szöveges feladat'],
      solution: `Legyen Dóra jelenlegi életkora $x$, ekkor az édesanyja most $3x$ éves.

**6 év múlva:** Dóra $x + 6$, az édesanyja $3x + 6$ éves lesz.
$$3x + 6 = 2{,}5 \\cdot (x + 6)$$
$$3x + 6 = 2{,}5x + 15$$
$$0{,}5x = 9 \\implies x = 18.$$

Dóra most 18 éves, így **6 év múlva** $18 + 6 = \\mathbf{24}$ éves lesz (édesanyja pedig $54 + 6 = 60$ éves, és valóban $60 : 24 = 2{,}5$).

*A 18 éves csapda: ez Dóra jelenlegi kora, de a kérdés a 6 év múlvai életkorára vonatkozik.*`
    }
  }
};
