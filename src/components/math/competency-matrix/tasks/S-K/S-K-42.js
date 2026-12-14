export default {
  id: 'S-K-42',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Zsírkréták csukott szemmel',
      difficulty: 4,
      scenario: 'Egy dobozban **5 piros**, **4 kék** és **3 sárga** zsírkréta van. Csukott szemmel húzunk ki krétákat egymás után úgy, hogy a kihúzottakat nem tesszük vissza.',
      question: '**Legalább hány** krétát kell kihúznunk ahhoz, hogy **biztosan** legyen köztük legalább egy piros?',
      options: ['4 krétát', '6 krétát', '8 krétát', '12 krétát'],
      answer: '8 krétát',
      keywords: ['biztos esemény', 'legrosszabb eset', 'valószínűség'],
      solution: `Gondoljuk végig a legpechesebb esetet, amikor a lehető legtovább nem húzunk pirosat!
Először kihúzhatjuk az összes kéket (4 db) és az összes sárgát (3 db):
4 + 3 = **7 kréta**, és még egyetlen piros sincs köztük.

A **8. kréta** viszont már biztosan piros lesz, mert más szín nem maradt a dobozban!
Tehát legalább **8 krétát** kell kihúznunk.

*Vigyázz: a 7 kréta még nem elég biztosan, mert mind a 7 lehet kék és sárga!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Kis lottó — egy eltalálás',
      difficulty: 7,
      scenario: 'Az öttalálatos lottón az 1–90 közül **5 számot** sorsolnak. Egy szelvényen **5 szám** van.',
      question: 'Mennyi a valószínűsége, hogy **mind az 5** számot eltaláljuk?',
      options: [
        '$\\tfrac{1}{90}$',
        '$\\tfrac{1}{{90 \\choose 5}}$',
        '$\\tfrac{5}{90}$',
        '$\\tfrac{5}{{90 \\choose 5}}$'
      ],
      answer: '$\\tfrac{1}{{90 \\choose 5}}$',
      keywords: ['valószínűség', 'kombinatorika', 'lottó'],
      solution: `Az összes lehetséges sorsolás száma $\\binom{90}{5}$; a kedvező pontosan 1.

$$P = \\dfrac{1}{\\binom{90}{5}}$$

**A helyes válasz: $\\tfrac{1}{{90 \\choose 5}}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Iskolai minilottó — pontosan 2 találat',
      difficulty: 7,
      scenario: 'Az iskolai minilottón az **1-től 10-ig** terjedő egész számok közül **3 különböző számot** sorsolnak ki. Marci egy szelvényen 3 számot jelöl be.',
      question: 'Mennyi a valószínűsége, hogy Marcinak **pontosan 2 találata** lesz?',
      options: ['1/120', '7/120', '7/40', '11/60'],
      answer: '7/40',
      keywords: ['valószínűség', 'lottó', 'kombináció'],
      solution: `**Összes lehetséges húzás** ($10$-ből $3$ szám, sorrend nélkül):
$$\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 120.$$

**Kedvező húzások** (pontosan $2$ találat):
- Marci $3$ száma közül $2$-t kell kihúzni: $\\binom{3}{2} = 3$-féleképpen.
- A maradék $7$ nem megjelölt szám közül $1$-et kell kihúzni: $\\binom{7}{1} = 7$-féleképpen.
- Kedvező esetek száma: $3 \\cdot 7 = 21$.

**Valószínűség:**
$$P = \\frac{21}{120} = \\mathbf{\\frac{7}{40}}.$$

*A $\\frac{7}{120}$ akkor jön ki, ha elfelejtjük megszorozni $3$-mal (melyik $2$ szám talál be a $3$-ból); a $\\frac{11}{60} = \\frac{22}{120}$ a „legalább 2 találat” esélye.*`
    }
  }
};
