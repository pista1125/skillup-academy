export default {
  id: 'M-K-37',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '3.6',
      title: 'Négyjegyű lakatkód rejtvénye',
      difficulty: 7,
      scenario: 'Egy négyjegyű lakatkódról ennyit tudunk: az **ezrese 3**, a **százasa kétszerese az ezresének**, a **tízese 4-gyel kisebb a százasánál**, a **négy számjegy összege pedig 19**.',
      question: 'Mi a négyjegyű lakatkód?',
      visual: {
        type: 'sequence',
        elements: ['?', '?', '?', '?']
      },
      options: ['3-6-2-6', '3-6-2-8', '3-6-4-6', '3-6-8-2'],
      answer: '3-6-2-8',
      keywords: ['helyi érték', 'számjegy', 'logikai rejtvény'],
      solution: `Határozzuk meg a számjegyeket sorban:
- Ezres: **3**
- Százas: 2 · 3 = **6**
- Tízes: 6 − 4 = **2**

Az első három számjegy összege: 3 + 6 + 2 = **11**.
Mivel mind a négy számjegy összege 19, az egyes:
19 − 11 = **8**.

A lakatkód tehát **3-6-2-8**.

*Vigyázz: a tízest a százasból (6) kell kivonni, nem pedig az ezresből!*`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '3.3',
      title: 'Kombinatorika — kódlakat',
      difficulty: 7,
      scenario: 'Egy kódlakathoz **3 számjegyű kódot** kell megadni. Minden jegy **0-tól 9-ig** lehet, és a jegyek **ismétlődhetnek**.',
      question: 'Hány **különböző kód** állítható össze?',
      visual: {
        type: 'formula',
        formula: '10 × 10 × 10 = ?',
        variables: []
      },
      options: ['30', '300', '720', '1000'],
      answer: '1000',
      keywords: ['kombinatorika', 'variáció ismétléssel'],
      solution: 'Minden helyre 10 választás, független: $10 \\cdot 10 \\cdot 10 = \\mathbf{1000}$ kód.'
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '3.2',
      title: 'Rádiójel a Marsról',
      difficulty: 6,
      scenario: 'Egy marsjáró rádiójelet küld a Földre abban a pillanatban, amikor a két bolygó távolsága $2{,}25 \\cdot 10^8\\text{ km}$. A rádióhullámok a fény sebességével, $3 \\cdot 10^8\\text{ m/s}$-mal terjednek.',
      question: 'Hány perc alatt ér el a rádiójel a Marsról a Földre?',
      visual: {
        type: 'table',
        caption: 'Csillagászati adatok',
        headers: ['Mennyiség', 'Érték'],
        rows: [
          ['Föld–Mars távolság', '2,25 · 10⁸ km'],
          ['Rádióhullám sebessége', '3 · 10⁸ m/s']
        ]
      },
      options: ['0,75 perc', '7,5 perc', '12,5 perc', '125 perc'],
      answer: '12,5 perc',
      keywords: ['normálalak', 'mértékegység-átváltás', 'sebesség'],
      solution: `**1. Mértékegység-átváltás** (km → m, szorzás $10^3$-nal):
$$s = 2{,}25 \\cdot 10^8\\text{ km} = 2{,}25 \\cdot 10^{11}\\text{ m}.$$

**2. Terjedési idő másodpercben:**
$$t = \\dfrac{s}{v} = \\dfrac{2{,}25 \\cdot 10^{11}}{3 \\cdot 10^8} = 0{,}75 \\cdot 10^3 = 750\\text{ s}.$$

**3. Átváltás percre:**
$$750 : 60 = \\mathbf{12{,}5\\text{ perc}}.$$

*A 0,75 perc akkor jön ki, ha elfelejtjük a km → m átváltást; a 7,5 perc pedig 60 helyett 100-zal való osztás hibája.*`
    }
  }
};
