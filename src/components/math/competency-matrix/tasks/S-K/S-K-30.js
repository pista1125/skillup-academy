export default {
  id: 'S-K-30',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Vegyes páros váltófutás',
      difficulty: 5,
      scenario: 'A 4.a osztályból **4 lány** és **3 fiú** jelentkezett a vegyes páros váltóra (egy pár 1 lányból és 1 fiúból áll). Van köztük **2 testvérpár** (1-1 fiú és lány), és a szabály szerint testvérek nem alkothatnak egy párt.',
      question: 'Hány különböző szabályos vegyes párt állíthat össze a tanár?',
      options: ['7 pár', '9 pár', '10 pár', '12 pár'],
      answer: '10 pár',
      keywords: ['kombinatorika', 'párképzés', 'feltétel'],
      solution: `Először számoljuk meg az összes lehetséges lány–fiú párt megkötés nélkül:
4 · 3 = **12 pár**.

Ebből 2 testvérpár nem indulhat együtt, ezért levonjuk őket:
12 − 2 = **10 pár**.

*Vigyázz: a 4 + 3 = 7 csak a gyerekek száma, a párok számához szorozni kell!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Kvízverseny — csapatösszeállítás',
      difficulty: 6,
      scenario: 'Egy 12 fős szakkörből **4 fős** kvízcsapatot állítunk össze. A csapaton belül a sorrend **nem számít**.',
      question: 'Hányféle **különböző csapat** választható ki?',
      options: ['220', '330', '495', '792'],
      answer: '495',
      keywords: ['kombináció', 'binomiális'],
      solution: `**Kombináció (sorrend nem számít):**

$$\\binom{12}{4} = \\dfrac{12 \\cdot 11 \\cdot 10 \\cdot 9}{4 \\cdot 3 \\cdot 2 \\cdot 1} = \\dfrac{11880}{24} = \\mathbf{495}$$

**A helyes válasz: 495.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Vegyes diákbizottság összeállítása',
      difficulty: 6,
      scenario: 'Az évfolyam diákbizottságába **5 fiú** és **4 lány** jelentkezett. Közülük **4 főt** választanak be úgy, hogy a bizottságban **pontosan 2 fiú és 2 lány** legyen (a kiválasztás sorrendje nem számít).',
      question: 'Hányféle különböző bizottság állítható össze?',
      options: ['16', '60', '126', '240'],
      answer: '60',
      keywords: ['kombinatorika', 'kombináció', 'szorzási elv'],
      solution: `A fiúkat és a lányokat egymástól függetlenül választhatjuk ki, sorrend nélkül:

- $2$ fiú kiválasztása $5$-ből: $\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10$-féleképpen.
- $2$ lány kiválasztása $4$-ből: $\\binom{4}{2} = \\frac{4 \\cdot 3}{2} = 6$-féleképpen.

A szorzási elv alapján:
$$10 \\cdot 6 = \\mathbf{60} \\text{ különböző bizottság.}$$

*A 16 a helytelen összeadásból ($10 + 6$), a 126 a feltétel nélküli választásból ($\\binom{9}{4}$), a 240 pedig abból adódik, ha a sorrendet is figyelembe vesszük ($5 \\cdot 4 \\cdot 4 \\cdot 3$).*`
    }
  }
};
