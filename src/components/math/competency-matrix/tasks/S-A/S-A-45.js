export default {
  id: 'S-A-45',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Futóverseny döntője',
      difficulty: 5,
      scenario: 'A futóverseny döntőjébe négy gyerek jutott: Ádám, Bence, Cili és Dóra. Holtverseny nincs.',
      question: 'Hányféleképpen alakulhat az **első két hely** (az 1. és a 2. helyezett) sorrendje?',
      options: ['6-féleképpen', '8-féleképpen', '12-féleképpen', '16-féleképpen'],
      answer: '12-féleképpen',
      keywords: ['sorrend', 'dobogó', 'kombinatorika'],
      solution: `1. Az 1. helyre a **4** gyerek közül bárki beérhet.
2. A 2. helyre a maradék **3** gyerek közül kerülhet valaki.

Összesen: 4 · 3 = **12-féleképpen**.

*Vigyázz: itt számít a sorrend, mert más eredmény, ha Ádám az első és Bence a második, mint fordítva!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Dobogósok',
      difficulty: 4,
      scenario: '**5 versenyző** közül az első három helyezést osztjuk ki (1., 2., 3.).',
      question: 'Hányféle dobogósorrend lehetséges?',
      options: ['10', '15', '60', '125'],
      answer: '60',
      keywords: ['variáció', 'sorrend'],
      solution: `Az 1. helyre 5, a 2.-ra 4, a 3.-ra 3 lehetőség:

$$5 \\cdot 4 \\cdot 3 = \\mathbf{60}$$

**A helyes válasz: 60.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.3',
      title: '100 méteres döntő — dobogós sorrend',
      difficulty: 4,
      scenario: 'Az iskolai atlétikaverseny 100 méteres síkfutásának döntőjébe 8 versenyző jutott be. Holtverseny nincs.',
      question: 'Hányféleképpen alakulhat ki az arany-, az ezüst- és a bronzérmes sorrendje?',
      visual: null,
      options: ['24', '56', '336', '512'],
      answer: '336',
      keywords: ['kombinatorika', 'variáció', 'dobogó'],
      solution: `Az érmeknél számít a sorrend, és egy versenyző csak egy helyet szerezhet meg:

- **1. hely (arany):** 8-féleképpen
- **2. hely (ezüst):** a maradék 7 futóból 7-féleképpen
- **3. hely (bronz):** a maradék 6 futóból 6-féleképpen

Összesen:

$$8 \\cdot 7 \\cdot 6 = \\mathbf{336}$$

*Az 56-nál nem vettük figyelembe a sorrendet ($\\binom{8}{3}$), az 512 ($8^3$) pedig megengedné, hogy ugyanaz a futó több érmet is nyerjen.*`
    }
  }
};
