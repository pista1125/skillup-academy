export default {
  id: 'S-A-17',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Dobókocka-játék',
      difficulty: 2,
      scenario: 'Marci és Nóri egy szabályos dobókockával (1-től 6-ig számozva) játszik. Marci akkor kap pontot, ha **4-nél nagyobb** számot dob. Nóri akkor kap pontot, ha **páros** számot dob.',
      question: 'Kinek van **nagyobb esélye** egy dobásból pontot szerezni?',
      options: [
        'Marcinak, 2-féle dobással',
        'Marcinak, 3-féle dobással',
        'Nórinak, 3-féle dobással',
        'Egyenlő az esélyük'
      ],
      answer: 'Nórinak, 3-féle dobással',
      keywords: ['dobókocka', 'esély', 'összehasonlítás'],
      solution: `Írjuk ki mindkét gyerek nyerő dobásait:

- Marci (4-nél nagyobb): 5, 6 → **2-féle** dobás.
- Nóri (páros szám): 2, 4, 6 → **3-féle** dobás.

Mivel 3 több mint 2, **Nórinak** van nagyobb esélye, **3-féle dobással**.

*Vigyázz: a 4 nem nagyobb 4-nél, ezért Marcinak csak az 5 és a 6 jó!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Dobókocka — nagyobb, mint 4',
      difficulty: 3,
      scenario: 'Szabályos dobókockával dobunk.',
      question: 'Mennyi a valószínűsége, hogy **4-nél nagyobbat** dobunk?',
      options: ['$\\tfrac{1}{6}$', '$\\tfrac{1}{3}$', '$\\tfrac{1}{2}$', '$\\tfrac{2}{3}$'],
      answer: '$\\tfrac{1}{3}$',
      keywords: ['valószínűség', 'klasszikus'],
      solution: `Kedvező: $5, 6$ → **2 kedvező**. Összes: **6**.

$$P = \\dfrac{2}{6} = \\dfrac{1}{3}$$

**A helyes válasz: $\\tfrac{1}{3}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'Két dobókocka összege',
      difficulty: 5,
      scenario: 'Egy társasjátékban egyszerre két szabályos (1-től 6-ig számozott) dobókockával dobunk. Csak akkor léphetünk ki a börtönből, ha a két dobott szám összege **legalább 9**.',
      question: 'Mi a valószínűsége, hogy egy dobással kiléphetünk a börtönből?',
      visual: null,
      options: ['1/6', '1/4', '5/18', '1/3'],
      answer: '5/18',
      keywords: ['klasszikus valószínűség', 'két dobókocka', 'kedvező esetek'],
      solution: `Két dobókockával összesen $6 \\cdot 6 = 36$ egyenlően valószínű rendezett számpár dobható.

Írjuk össze a legalább 9 összeget adó párokat:
- **Összeg = 9:** $(3;6), (4;5), (5;4), (6;3)$ → 4 eset
- **Összeg = 10:** $(4;6), (5;5), (6;4)$ → 3 eset
- **Összeg = 11:** $(5;6), (6;5)$ → 2 eset
- **Összeg = 12:** $(6;6)$ → 1 eset

Kedvező esetek száma: $4 + 3 + 2 + 1 = 10$.
$$P = \\frac{10}{36} = \\mathbf{\\frac{5}{18}}$$

*Az 1/6 ($\\frac{6}{36}$) akkor jön ki, ha a 9-es összeget nem számoljuk bele („több mint 9”), az 1/3 pedig a 4 lehetséges összeg (9, 10, 11, 12) és a 12 téves hányadosa.*`
    }
  }
};
