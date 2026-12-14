export default {
  id: 'S-K-12',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Kétjegyű páros számok kártyákból',
      difficulty: 6,
      scenario: 'A négy számkártyából (`2`, `5`, `7`, `8`) **kétjegyű páros számokat** rakunk ki. Egy számban minden kártyát legfeljebb egyszer használhatunk fel.',
      question: 'Hány különböző kétjegyű páros számot tudunk kirakni?',
      visual: {
        type: 'sequence',
        elements: ['2', '5', '7', '8']
      },
      options: ['4 darab', '6 darab', '8 darab', '12 darab'],
      answer: '6 darab',
      keywords: ['kombinatorika', 'páros szám', 'számkártya'],
      solution: `Egy szám akkor páros, ha az **egyesek helyén** páros számjegy áll.
A kártyák közül csak a **2** és a **8** páros (2 lehetőség).

- Ha **2** áll hátul, elé a maradék 3 kártya kerülhet: 52, 72, 82 (3 szám).
- Ha **8** áll hátul, elé a maradék 3 kártya kerülhet: 28, 58, 78 (3 szám).

Összesen 3 · 2 = **6 darab** kétjegyű páros szám rakható ki.

*Vigyázz: egy kártyát nem használhatsz fel kétszer, ezért a 22 és a 88 nem számít bele!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Háromjegyű páros számok',
      difficulty: 6,
      scenario: 'A $\\{1, 2, 3, 4, 5\\}$ számjegyekből **háromjegyű páros** számokat képzünk. A számjegyek **ismétlődhetnek**.',
      question: 'Hány ilyen szám létezik?',
      options: ['25', '40', '50', '125'],
      answer: '50',
      keywords: ['kombinatorika', 'szorzási elv', 'páros'],
      solution: `**Utolsó jegy** (egység): páros → $\\{2, 4\\}$ → **2** lehetőség.

**Első** (százas): $5$, **második** (tízes): $5$.

$$5 \\cdot 5 \\cdot 2 = \\mathbf{50}$$

**A helyes válasz: 50.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Háromjegyű páros számok 0-val',
      difficulty: 6,
      scenario: 'A **0, 1, 2, 3, 4, 5** számjegyekből háromjegyű, **páros** számokat alkotunk úgy, hogy egy számban **minden számjegy legfeljebb egyszer** szerepelhet (és a szám természetesen nem kezdődhet 0-val).',
      question: 'Hány ilyen háromjegyű páros szám létezik?',
      options: ['48', '52', '60', '72'],
      answer: '52',
      keywords: ['kombinatorika', 'páros számok', 'esetszétválasztás', 'ismétlés nélkül'],
      solution: `Mivel a 0 szerepel a számjegyek között, a százas és az egyes helyi érték feltétele ütközhet — ezért **esetszétválasztásra** van szükség az utolsó számjegy szerint:

- **1. eset — a szám 0-ra végződik (1 lehetőség):**
  - Százas helyi érték: $5$ lehetőség ($1, 2, 3, 4, 5$)
  - Tízes helyi érték: $4$ megmaradt számjegy
  - Ebben az esetben: $5 \\cdot 4 \\cdot 1 = 20$ szám.

- **2. eset — a szám 2-re vagy 4-re végződik (2 lehetőség):**
  - Százas helyi érték: nem lehet 0 és nem lehet az utolsó jegy → $4$ lehetőség
  - Tízes helyi érték: a 0 már választható, 2 jegyet elhasználtunk → $4$ lehetőség
  - Ebben az esetben: $4 \\cdot 4 \\cdot 2 = 32$ szám.

Összesen: $20 + 32 = \\mathbf{52}$ szám.

*A 60 ($5 \\cdot 4 \\cdot 3$) hibás, mert nem veszi figyelembe, hogy a 2-es vagy 4-es végződésnél a 0 nem kerülhet az első helyre.*`
    }
  }
};
