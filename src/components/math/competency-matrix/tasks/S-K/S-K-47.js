export default {
  id: 'S-K-47',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.6',
      title: 'Biciklizár növekvő kódjai',
      difficulty: 7,
      scenario: 'Levi biciklizárján egy **háromjegyű** kódot kell beállítani az **1, 2, 3, 4, 5** számjegyekből. A számjegyeknek balról jobbra **szigorúan növekedniük** kell (például a 135 jó, de a 153 és a 224 nem).',
      question: 'Hány különböző szabályos kódot tud beállítani Levi?',
      options: ['6 kód', '8 kód', '10 kód', '15 kód'],
      answer: '10 kód',
      keywords: ['kombinatorika', 'növekvő számjegyek', 'összeszámlálás'],
      solution: `Soroljuk fel rendszerezetten az első számjegy szerint!
- **1-gyel kezdődők:** 123, 124, 125, 134, 135, 145 → **6 kód**
- **2-vel kezdődők:** 234, 235, 245 → **3 kód**
- **3-mal kezdődők:** 345 → **1 kód**
- 4-gyel már nem kezdődhet, mert nincs utána két nagyobb számjegy.

Összesen: 6 + 3 + 1 = **10 kód**.

*Vigyázz: ha 1-gyel kezdődik, a 134 és 135 mellé a 145-öt se hagyd ki!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Négyjegyű szám — szomszédos jegyek',
      difficulty: 7,
      scenario: 'Az $\\{1, 2, 3, 4, 5\\}$ jegyekből **négyjegyű**, **különböző** jegyekből álló számot képzünk.',
      question: 'Hány ilyen szám létezik?',
      options: ['60', '100', '120', '625'],
      answer: '120',
      keywords: ['variáció'],
      solution: `$$5 \\cdot 4 \\cdot 3 \\cdot 2 = \\mathbf{120}$$

**A helyes válasz: 120.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Négyjegyű, 4-gyel osztható számok',
      difficulty: 7,
      scenario: 'Az $\\{1, 2, 3, 4, 5\\}$ számjegyekből **négyjegyű, 4-gyel osztható** számokat alkotunk úgy, hogy egy számban **minden számjegy különböző**.',
      question: 'Hány ilyen négyjegyű szám létezik?',
      options: ['18', '24', '30', '48'],
      answer: '24',
      keywords: ['kombinatorika', '4-gyel való oszthatóság', 'számképzés'],
      solution: `Egy szám pontosan akkor osztható $4$-gyel, ha az **utolsó két jegyéből** alkotott kétjegyű szám osztható $4$-gyel.

Az $\\{1, 2, 3, 4, 5\\}$ halmazból különböző jegyekkel képezhető, $4$-gyel osztható végződések:
$$12,\\; 24,\\; 32,\\; 52 \\quad (\\text{összesen } 4 \\text{ féle végződés}).$$

Minden egyes végződéshez a megmaradt $3$ számjegyből az első két helyre $3 \\cdot 2 = 6$-féleképpen választhatunk jegyeket.

Összesen: $4 \\cdot 6 = \\mathbf{24}$ ilyen négyjegyű szám létezik.

*A 48 az összes páros (2-vel osztható) négyjegyű szám száma, a 18 pedig akkor jön ki, ha az egyik 4-gyel osztható végződést (gyakran az 52-t vagy a 24-et) kifelejtjük.*`
    }
  }
};
