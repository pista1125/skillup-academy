export default {
  id: 'S-A-18',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '2.3',
      title: 'Társasjáték három fordulóban',
      difficulty: 4,
      scenario: 'Három barát három fordulón át társasjátékozott. A táblázat mutatja, ki hány pontot szerzett az egyes fordulókban.',
      question: 'Mennyivel szerzett több pontot az **első** helyezett, mint a **harmadik** helyezett?',
      visual: {
        type: 'table',
        caption: 'Társasjáték pontszámok',
        headers: ['Játékos', '1. forduló', '2. forduló', '3. forduló'],
        rows: [
          ['Peti', '18', '24', '15'],
          ['Zsófi', '22', '19', '25'],
          ['Áron', '16', '28', '17']
        ]
      },
      options: ['5 ponttal', '7 ponttal', '9 ponttal', '11 ponttal'],
      answer: '9 ponttal',
      keywords: ['táblázat', 'összegzés', 'összehasonlítás'],
      solution: `Számoljuk ki minden játékos összpontszámát!

- Peti: 18 + 24 + 15 = **57 pont** (3. helyezett)
- Zsófi: 22 + 19 + 25 = **66 pont** (1. helyezett)
- Áron: 16 + 28 + 17 = **61 pont** (2. helyezett)

A különbség az első és a harmadik között: 66 − 57 = **9 ponttal** több.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Dobozból golyóhúzás',
      difficulty: 3,
      scenario: 'Egy dobozban **4 piros** és **6 kék** golyó van. Egyet húzunk.',
      question: 'Mennyi a valószínűsége, hogy **piros**?',
      options: ['$\\tfrac{1}{5}$', '$\\tfrac{2}{5}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{5}$'],
      answer: '$\\tfrac{2}{5}$',
      keywords: ['valószínűség', 'klasszikus'],
      solution: `Összes: $4+6 = 10$. Kedvező: $4$ piros.

$$P = \\dfrac{4}{10} = \\dfrac{2}{5}$$

**A helyes válasz: $\\tfrac{2}{5}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Golyók hozzáadása adott valószínűséghez',
      difficulty: 6,
      scenario: 'Egy átlátszatlan dobozban **5 piros** és **15 kék** golyó van. Szeretnénk még néhány **piros** golyót betenni a dobozba úgy, hogy vaktában húzva egy golyót a piros húzásának valószínűsége pontosan **40%** legyen.',
      question: 'Hány piros golyót kell még a dobozba tenni?',
      visual: null,
      options: ['3', '5', '6', '10'],
      answer: '5',
      keywords: ['valószínűség', 'egyenlet', 'százalék'],
      solution: `Legyen $x$ a betett piros golyók száma. Ekkor a dobozban $5 + x$ piros és összesen $20 + x$ golyó lesz. A $40\\% = \\frac{2}{5}$, így:
$$\\frac{5 + x}{20 + x} = \\frac{2}{5}$$

Keresztbe szorozva:
$$5(5 + x) = 2(20 + x)$$
$$25 + 5x = 40 + 2x \\implies 3x = 15 \\implies x = \\mathbf{5}$$

Ellenőrzés: $5 + 5 = 10$ piros a $20 + 5 = 25$ golyóból, és $\\frac{10}{25} = 40\\%$ ✓.

*A 3 tipikus csapda: aki csak a 20 golyó 40%-át (8-at) számolja ki, és $8 - 5 = 3$-at mond, elfelejti, hogy a betett golyók az összlétszámot is növelik!*`
    }
  }
};
