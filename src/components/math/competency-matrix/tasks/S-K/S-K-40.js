export default {
  id: 'S-K-40',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két dobókocka összege',
      difficulty: 6,
      scenario: 'Két hagyományos, 6 oldalú dobókockával dobunk egyszerre, és összeadjuk a két dobott számot.',
      question: 'A felsorolt összegek közül melyiknek a **legnagyobb az esélye**, hogy kijön?',
      options: ['Az összeg 4', 'Az összeg 6', 'Az összeg 7', 'Az összeg 11'],
      answer: 'Az összeg 7',
      keywords: ['valószínűség', 'dobókocka', 'összeg', 'esély'],
      solution: `Számoljuk össze, hányféleképpen jöhet ki az egyes összeg (első kocka + második kocka):
- **4:** 1+3, 2+2, 3+1 → **3-féleképpen**
- **6:** 1+5, 2+4, 3+3, 4+2, 5+1 → **5-féleképpen**
- **7:** 1+6, 2+5, 3+4, 4+3, 5+2, 6+1 → **6-féleképpen**
- **11:** 5+6, 6+5 → **2-féleképpen**

A legtöbbféleképpen a **7** jöhet ki, ezért ennek a legnagyobb az esélye.

*Vigyázz: a 2+5 és az 5+2 két külön dobásnak számít, mert az egyik vagy a másik kocka mutatja a 2-est!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két kocka — legalább egy hatos',
      difficulty: 6,
      scenario: 'Két **szabályos dobókockát** dobunk egyszerre.',
      question: 'Mennyi a valószínűsége, hogy **legalább az egyik** 6-os?',
      options: ['$\\tfrac{1}{6}$', '$\\tfrac{1}{3}$', '$\\tfrac{11}{36}$', '$\\tfrac{1}{2}$'],
      answer: '$\\tfrac{11}{36}$',
      keywords: ['valószínűség', 'komplementer', 'két kocka'],
      solution: `**Komplementer:** egyik sem 6-os.

Minden kockán 5 „nem 6-os" szám van, tehát:

$$P(\\text{egyik sem 6}) = \\dfrac{5}{6} \\cdot \\dfrac{5}{6} = \\dfrac{25}{36}$$

**Kedvező (legalább egy 6):**

$$P = 1 - \\dfrac{25}{36} = \\dfrac{11}{36}$$

**A helyes válasz: $\\tfrac{11}{36}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két dobókocka — páros szorzat és nagy összeg',
      difficulty: 6,
      scenario: 'Két szabályos hatoldalú dobókockát egyszerre feldobunk.',
      question: 'Mennyi a valószínűsége, hogy a két dobott szám **szorzata páros** ÉS az **összege legalább 9**?',
      options: ['1/6', '1/4', '5/18', '3/4'],
      answer: '1/4',
      keywords: ['valószínűség', 'dobókocka', 'összetett feltétel'],
      solution: `Két kockánál összesen $6 \\cdot 6 = 36$ egyformán valószínű számpár létezik.

Soroljuk fel azokat a párokat, amelyeknél az **összeg $\\ge 9$**, és ellenőrizzük a szorzat párosságát (akkor páros, ha legalább az egyik szám páros):
- Összeg $= 9$: $(3;6),\\ (4;5),\\ (5;4),\\ (6;3)$ → mind a $4$ szorzata páros.
- Összeg $= 10$: $(4;6),\\ (6;4)$ páros szorzatú, **de $(5;5)$ szorzata $25$ (páratlan!)** → $2$ kedvező eset.
- Összeg $= 11$: $(5;6),\\ (6;5)$ → $2$ kedvező eset.
- Összeg $= 12$: $(6;6)$ → $1$ kedvező eset.

Összesen $4 + 2 + 2 + 1 = 9$ kedvező eset van:
$$P = \\frac{9}{36} = \\mathbf{\\frac{1}{4}}.$$

*A $\\frac{5}{18} = \\frac{10}{36}$ akkor jön ki, ha elfelejtjük kizárni az $(5;5)$ páratlan szorzatú dobást.*`
    }
  }
};
