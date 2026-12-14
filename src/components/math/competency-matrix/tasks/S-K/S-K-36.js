export default {
  id: 'S-K-36',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Betűkockák — „BABA”',
      difficulty: 4,
      scenario: 'Petinek 4 betűkockája van: **B, A, B, A**. Mind a négy kockát egymás mellé rakva 4 betűs „szavakat” (akár értelmetleneket is) állít össze belőlük.',
      question: 'Hány különböző 4 betűs „szót” tud kirakni Peti?',
      options: ['4 szó', '6 szó', '8 szó', '12 szó'],
      answer: '6 szó',
      keywords: ['kombinatorika', 'ismétlődő betűk', 'összeszámlálás'],
      solution: `Írjuk fel sorban az összes különböző elrendezést aszerint, hogy hová kerül a két **B** betű:
1. **BB**AA (1. és 2. helyen)
2. **B**A**B**A (1. és 3. helyen)
3. **B**AA**B** (1. és 4. helyen)
4. A**BB**A (2. és 3. helyen)
5. A**B**A**B** (2. és 4. helyen)
6. AA**BB** (3. és 4. helyen)

Összesen **6 szó** rakható ki.

*Vigyázz: a két B és a két A egyforma, ezért felcserélésükkel nem kapunk új szót!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Azonos betűk — „MADÁR"',
      difficulty: 6,
      scenario: 'Az „MADÁR" szó **5 különböző** betűjét összekeverjük.',
      question: 'Hány különböző **5-betűs szó** rakható ki?',
      options: ['5', '25', '60', '120'],
      answer: '120',
      keywords: ['permutáció'],
      solution: `$5! = 120$ különböző sorrend.

**A helyes válasz: 120.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.6',
      title: 'Betűkeverés — „TAVASZ”',
      difficulty: 6,
      scenario: 'A **„TAVASZ”** szó 6 betűjét egy-egy kártyára írták (a két **A** kártya teljesen egyforma). A 6 kártyát egymás mellé rakva 6 betűs jelsorozatokat alkotunk (az értelmetlenek is számítanak).',
      question: 'Hány **különböző** 6 betűs betűsorozat alkotható?',
      options: ['120', '180', '360', '720'],
      answer: '360',
      keywords: ['ismétléses permutáció', 'kombinatorika', 'anagramma'],
      solution: `Ha mind a $6$ betű különböző lenne, akkor $6! = 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$ sorrend létezne.

Mivel azonban a két **A** betű felcserélése nem ad új szót, minden különböző betűsorozatot pontosan $2! = 2$-szer számoltunk meg:
$$\\frac{6!}{2!} = \\frac{720}{2} = \\mathbf{360}.$$

*A 720 akkor jön ki, ha elfelejtünk osztani a két azonos A betű miatt; a 120 pedig csak 5 betű permutációja ($5!$), ami figyelmen kívül hagyja a második A betű elhelyezkedését.*`
    }
  }
};
