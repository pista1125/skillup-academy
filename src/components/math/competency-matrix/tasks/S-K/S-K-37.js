export default {
  id: 'S-K-37',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.6',
      title: 'Csapatkapitány és helyettes',
      difficulty: 6,
      scenario: 'A vetélkedőre 5 gyerek jelentkezett: **3 lány** (Blanka, Cili, Éva) és **2 fiú** (Ákos, Dani). Közülük választanak **1 csapatkapitányt** és **1 helyettest** (ugyanaz a gyerek nem lehet mindkettő). A csapatkapitány csak lány lehet, a helyettes viszont bárki a maradék négy gyerek közül.',
      question: 'Hányféleképpen választható ki a csapatkapitány és a helyettese?',
      options: ['7-féleképpen', '10-féleképpen', '12-féleképpen', '20-féleképpen'],
      answer: '12-féleképpen',
      keywords: ['kombinatorika', 'feltételes kiválasztás', 'szorzási szabály'],
      solution: `Válasszuk ki először a csapatkapitányt, majd a helyettest:
- A csapatkapitány csak lány lehet, erre **3** lehetőség van (Blanka, Cili vagy Éva).
- Miután a kapitányt kiválasztottuk, a többi **4** gyerek közül bárki lehet a helyettes.

Összesen: 3 · 4 = **12-féleképpen**.

*Vigyázz: a helyettes nem csak fiú lehet, a másik két lány közül is választható, ezért nem 3 · 2 = 6!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Bajnokság kiválasztás',
      difficulty: 7,
      scenario: 'Egy 10 fős csapatból **3 fős** indulócsapatot állítunk össze a **kezdő**, **cserejátékos** és **kapus** pozícióra.',
      question: 'Hányféleképpen állítható össze a csapat?',
      options: ['30', '120', '720', '1000'],
      answer: '720',
      keywords: ['variáció', 'sorrend'],
      solution: `Sorrendes kiválasztás (3 különböző szerep):

$$10 \\cdot 9 \\cdot 8 = \\mathbf{720}$$

**A helyes válasz: 720.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.6',
      title: 'Zoknik a sötét fiókban',
      difficulty: 6,
      scenario: 'Egy sötét fiókban **7 fekete**, **5 szürke** és **4 kék** zokni hever ömlesztve. Nem látjuk a színeket, és egyesével húzzuk ki a zoknikat.',
      question: '**Legalább hány** zoknit kell kihúznunk ahhoz, hogy **biztosan** legyen köztük **két különböző színű pár** (például 2 fekete és 2 szürke, vagy 2 fekete és 2 kék, vagy 2 szürke és 2 kék)?',
      options: ['4', '6', '9', '10'],
      answer: '10',
      keywords: ['skatulya-elv', 'legrosszabb eset', 'kombinatorika'],
      solution: `Keressük meg a **legrosszabb esetet**, amikor még nincs két különböző színű párunk:

1. Kihúzhatjuk a legtöbb darabszámú színből az **összes** zoknit: $7$ feketét (ekkor még csak egyetlen színből van párunk).
2. A maradék két színből kihúzhatunk $1$ szürkét és $1$ kéket — így még mindig nincs második színű pár!

Eddig $7 + 1 + 1 = 9$ zoknit húztunk ki, és még nem teljesült a feltétel.

A **10. zokni** viszont már csak szürke vagy kék lehet, amellyel biztosan kialakul a második színű pár is. Tehát legalább **$10$ zoknit** kell kihúznunk.

*A 4 csak egyetlen párt garantál, a 9 pedig a legrosszabb eset — onnan még $+1$ húzás kell a biztos teljesüléshez.*`
    }
  }
};
