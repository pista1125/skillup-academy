export default {
  id: 'S-A-33',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Két dobókocka összege',
      difficulty: 5,
      scenario: 'Egy piros és egy kék dobókockával dobunk egyszerre, majd összeadjuk a két kidobott számot.',
      question: 'Az alábbiak közül melyik összegnek a **legnagyobb az esélye**?',
      options: ['A 3-as összegnek', 'A 6-os összegnek', 'A 11-es összegnek', 'A 12-es összegnek'],
      answer: 'A 6-os összegnek',
      keywords: ['dobókocka', 'esély', 'összeg'],
      solution: `Írjuk fel, hányféleképpen kaphatjuk meg az egyes összegeket (piros + kék):

- **3**: 1+2, 2+1 → 2-féle
- **6**: 1+5, 2+4, 3+3, 4+2, 5+1 → **5-féle**
- **11**: 5+6, 6+5 → 2-féle
- **12**: 6+6 → 1-féle

A 6-os összeg jöhet ki a legtöbbféleképpen, ezért **a 6-os összegnek** a legnagyobb az esélye.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Két kocka — összeg',
      difficulty: 5,
      scenario: 'Két szabályos dobókockával dobunk.',
      question: 'Mennyi a valószínűsége, hogy a dobott számok **összege 7**?',
      options: ['$\\tfrac{1}{6}$', '$\\tfrac{5}{36}$', '$\\tfrac{1}{9}$', '$\\tfrac{7}{36}$'],
      answer: '$\\tfrac{1}{6}$',
      keywords: ['valószínűség', 'kockapáros'],
      solution: `Összesen $6 \\cdot 6 = 36$ kimenet.

Kedvező párok (összeg 7): $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ → **6**.

$$P = \\dfrac{6}{36} = \\dfrac{1}{6}$$

**A helyes válasz: $\\tfrac{1}{6}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Két dobókocka — összeg legalább 9',
      difficulty: 5,
      scenario: 'Két szabályos, hatoldalú dobókockával (egy pirossal és egy kékkel) egyszerre dobunk, és összeadjuk a dobott pontszámokat.',
      question: 'Mi a valószínűsége, hogy a két szám összege legalább 9?',
      visual: null,
      options: ['1/6', '5/18', '4/11', '5/12'],
      answer: '5/18',
      keywords: ['valószínűség', 'két kocka', 'esetek összeszámlálása'],
      solution: `Összes lehetséges kimenetel: $6 \\cdot 6 = 36$.

A kedvező (legalább 9-es összegű) számpárok:
- **9:** $(3;6), (4;5), (5;4), (6;3)$ — 4 eset
- **10:** $(4;6), (5;5), (6;4)$ — 3 eset
- **11:** $(5;6), (6;5)$ — 2 eset
- **12:** $(6;6)$ — 1 eset

Összesen $4 + 3 + 2 + 1 = 10$ kedvező eset:

$$P = \\frac{10}{36} = \\mathbf{\\frac{5}{18}}$$

*Az 1/6 akkor jön ki, ha a 9-et kihagyjuk („9-nél nagyobb”), a 4/11 pedig abból a tévhitből, hogy a 11 lehetséges összeg (2–12) egyforma esélyű.*`
    }
  }
};
