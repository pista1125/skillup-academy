export default {
  id: 'H-K-02',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Testvérek életkora',
      difficulty: 6,
      scenario: 'Nóri most **4 évvel idősebb** az öccsénél, Bencénél. **3 év múlva** a két testvér együtt pontosan **26 éves** lesz.',
      question: 'Hány éves most Nóri?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Különbség most',
            formula: 'Nóri = Bence + 4 év'
          },
          {
            label: '3 év múlva együtt',
            formula: 'Nóri + Bence = 26 év'
          }
        ]
      },
      options: ['8 éves', '10 éves', '12 éves', '15 éves'],
      answer: '12 éves',
      keywords: ['életkor', 'összeg és különbség', 'nyitott mondat'],
      solution: `Számoljuk ki először, hány évesek **most** együtt!

3 év múlva mindkét gyerek 3 évvel idősebb lesz, tehát együtt 3 + 3 = 6 évvel lesznek idősebbek:
26 − 6 = **20 év** a mostani koruk összege.

Ha Nóri is ugyanannyi idős lenne, mint Bence, akkor együtt 20 − 4 = 16 évesek lennének.
- Bence most: 16 : 2 = **8 éves**
- Nóri most: 8 + 4 = **12 éves**

Ellenőrzés: 3 év múlva Bence 11, Nóri 15 éves lesz, együtt 11 + 15 = 26 év.

*Vigyázz: 3 év múlva mindkét testvér öregszik 3 évet, nem csak az egyikük! Ha csak 3-at vonsz ki 26-ból, elcsúszik a megoldás.*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Két testvér — életkor',
      difficulty: 7,
      scenario: 'Anna most **3-szor olyan idős**, mint a testvére, Peti. 5 év múlva Anna már csak **2-szer olyan idős** lesz, mint Peti.',
      question: 'Hány évesek most?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'A = 3 · P',
            result: 'A = ?, P = ?'
          },
          {
            label: '5 év múlva',
            formula: 'A + 5 = 2 · (P + 5)',
            result: ''
          }
        ]
      },
      answer: {
        Peti: 5,
        Anna: 15
      },
      keywords: ['egyenlet', 'szöveges feladat'],
      solution: `**Egyenlet felírása:**

Legyen Peti most $x$ éves. Anna: $3x$.

5 év múlva: Peti $x+5$, Anna $3x+5$, és $3x+5 = 2(x+5)$.

**Megoldás:**

$3x + 5 = 2x + 10$
$x = 5$

**Peti most 5, Anna 15 éves.**

Ellenőrzés 5 év múlva: Peti 10, Anna 20 → $20 = 2 \\cdot 10$ ✓`
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Testvérek életkora 5 év múlva',
      difficulty: 5,
      scenario: 'Bence most pontosan **háromszor** annyi idős, mint a húga, Dóra. **5 év múlva** Bence már csak **kétszer** lesz idősebb Dóránál.',
      question: 'Hány éves lesz Bence 5 év múlva?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'Dóra: x   |   Bence: 3·x'
          },
          {
            label: '5 év múlva',
            formula: 'Dóra: x + 5   |   Bence: 3·x + 5'
          }
        ]
      },
      options: ['10 éves', '15 éves', '20 éves', '25 éves'],
      answer: '20 éves',
      keywords: ['elsőfokú egyenlet', 'szöveges feladat', 'életkor'],
      solution: `Legyen Dóra mostani életkora $x$ év, ekkor Bence most $3x$ éves.

**Egyenlet az 5 év múlva fennálló arányra:**
$$3x + 5 = 2(x + 5)$$
$$3x + 5 = 2x + 10$$
$$x = 5$$

Dóra most $5$ éves, Bence most $3 \\cdot 5 = 15$ éves.

**Bence életkora 5 év múlva:** $15 + 5 = \\mathbf{20}$ éves.

*A 15 éves válasz Bence jelenlegi életkora, a 10 éves pedig Dóra 5 év múlva esedékes kora — érdemes mindig visszaolvasni a kérdést.*`
    }
  }
};
