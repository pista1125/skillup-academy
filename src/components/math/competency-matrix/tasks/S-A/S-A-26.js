export default {
  id: 'S-A-26',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Számkártyák a dobozban',
      difficulty: 3,
      scenario: 'Egy dobozban az 1-től 9-ig számozott kártyák vannak, minden számból pontosan egy. Csukott szemmel kihúzunk egy kártyát.',
      question: 'Melyik eseménynek **nagyobb az esélye**, és hány kártya tartozik hozzá?',
      visual: {
        type: 'sequence',
        elements: [1, 2, 3, 4, 5, 6, 7, 8, 9]
      },
      options: [
        'Páros számot húzunk (4 kártya)',
        'Páros számot húzunk (5 kártya)',
        'Páratlan számot húzunk (5 kártya)',
        'Egyenlő az esélyük (4-4 kártya)'
      ],
      answer: 'Páratlan számot húzunk (5 kártya)',
      keywords: ['esély', 'páros', 'páratlan', 'számkártya'],
      solution: `Válogassuk szét a kártyákat páros és páratlan számokra!

- Páros számok: 2, 4, 6, 8 → **4 kártya**.
- Páratlan számok: 1, 3, 5, 7, 9 → **5 kártya**.

Mivel a páratlan kártyákból több van (5 > 4), nagyobb az esélye, hogy **páratlan számot húzunk (5 kártya)**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Számkártya — páros szám',
      difficulty: 3,
      scenario: 'Egy dobozban 1-től 10-ig terjedő számkártyák vannak, egy-egy darab.',
      question: 'Mennyi a valószínűsége, hogy a húzott szám **páros**?',
      options: ['$\\tfrac{1}{10}$', '$\\tfrac{2}{5}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{5}$'],
      answer: '$\\tfrac{1}{2}$',
      keywords: ['valószínűség', 'páros'],
      solution: `Kedvező: $2,4,6,8,10$ → 5. Összes: 10.

$$P = \\dfrac{5}{10} = \\dfrac{1}{2}$$

**A helyes válasz: $\\tfrac{1}{2}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Számkártya — páros vagy 3-mal osztható',
      difficulty: 4,
      scenario: 'Egy dobozban 1-től 24-ig számozott, egyforma kártyák vannak. Csukott szemmel kihúzunk egy kártyát.',
      question: 'Mi a valószínűsége, hogy a kihúzott szám páros vagy 3-mal osztható?',
      visual: null,
      options: ['1/2', '2/3', '5/6', '1/6'],
      answer: '2/3',
      keywords: ['valószínűség', 'oszthatóság', 'halmazunió'],
      solution: `Összes eset: $24$.

- Páros számok (2-vel oszthatók): $24 : 2 = 12$ db.
- 3-mal osztható számok: $24 : 3 = 8$ db.
- Mindkettővel (6-tal) oszthatók: $24 : 6 = 4$ db (ezeket kétszer számoltuk).

Kedvező esetek: $12 + 8 - 4 = 16$.

$$P = \\frac{16}{24} = \\mathbf{\\frac{2}{3}}$$

*Az 5/6 akkor jön ki, ha elfelejtjük levonni a 6-tal osztható számokat ($20/24$).*`
    }
  }
};
