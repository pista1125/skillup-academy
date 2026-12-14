export default {
  id: 'M-K-16',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Palacsintasütés a zsúrra',
      difficulty: 5,
      scenario: 'A családi palacsintarecept **4 főre** szól. Zoliék **12 főre** sütnek palacsintát a születésnapi zsúrra. A kamrában már van **500 g** liszt, de tojást még egyáltalán nem vettek.',
      question: 'Hány gramm **lisztet** kell még venniük, és hány **tojás** kell összesen?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 12,
        highlight: 'Liszt',
        ingredients: [
          {
            name: 'Liszt',
            amount: 250,
            unit: 'g'
          },
          {
            name: 'Tej',
            amount: 4,
            unit: 'dl'
          },
          {
            name: 'Tojás',
            amount: 2,
            unit: 'db'
          }
        ]
      },
      options: [
        '250 g liszt és 6 tojás',
        '750 g liszt és 6 tojás',
        '250 g liszt és 8 tojás',
        '500 g liszt és 6 tojás'
      ],
      answer: '250 g liszt és 6 tojás',
      keywords: ['recept', 'arány', 'tömeg'],
      solution: `12 fő az 4 főnek a **3-szorosa** (12 : 4 = 3), ezért minden hozzávalóból 3-szor annyi kell.

- **Liszt:** 3 · 250 = **750 g** kell összesen. Mivel 500 g már van otthon, még 750 − 500 = **250 g** lisztet kell venni.
- **Tojás:** 3 · 2 = **6 db** tojás kell.

*Vigyázz: a 750 g a teljes lisztmennyiség, abból le kell vonni a kamrában lévő 500 g-ot!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Bank — kamatos kamat 2 évre',
      difficulty: 7,
      scenario: '**Tamás 200 000 Ft-ot** helyez el a bankban **évi 5% kamatos kamatra**. Nem vesz ki semmit.',
      question: 'Mennyi lesz a számláján **2 év múlva**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Betét',
            formula: '200 000 Ft'
          },
          {
            label: 'Kamat',
            formula: 'évi 5%, kamatos kamat'
          },
          {
            label: 'Időtartam',
            formula: '2 év'
          }
        ]
      },
      options: ['220 000 Ft', '220 500 Ft', '221 000 Ft', '230 000 Ft'],
      answer: '220 500 Ft',
      keywords: ['kamatos kamat', 'bank'],
      solution: `1. év: $200000 \\cdot 1{,}05 = 210\\,000$ Ft.

2. év: $210000 \\cdot 1{,}05 = \\mathbf{220\\,500}$ Ft.`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.2',
      title: 'Kamatos kamat vagy egyszerű kamat?',
      difficulty: 6,
      scenario: `Dóra **500 000 Ft**-ot köt le **2 évre**. Két bank ajánlata közül választhat:
- **Kék Bank:** évi **6% kamatos kamat** (az első év kamata hozzáadódik a tőkéhez, és a második évben az is kamatozik), kezelési költség nincs.
- **Zöld Bank:** évi **8% egyszerű kamat** (mindkét évben az eredeti 500 000 Ft 8%-át fizetik ki), de a 2 év végén egyszeri **12 000 Ft** kezelési költséget vonnak le.`,
      question: 'Melyik banknál kap kézhez több pénzt Dóra a 2 év végén, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék Bank',
            formula: '6%/év kamatos kamat, 0 Ft díj'
          },
          {
            label: 'Zöld Bank',
            formula: '8%/év egyszerű kamat, −12 000 Ft díj'
          }
        ]
      },
      options: [
        '6 200 Ft-tal a Zöld Banknál',
        '8 000 Ft-tal a Zöld Banknál',
        '9 400 Ft-tal a Zöld Banknál',
        '5 800 Ft-tal a Kék Banknál'
      ],
      answer: '6 200 Ft-tal a Zöld Banknál',
      keywords: ['kamatos kamat', 'egyszerű kamat', 'százalékszámítás'],
      solution: `Számítsuk ki mindkét banknál a 2 év végén kapott összeget:

- **Kék Bank (kamatos kamat):**
  $$500\\,000 \\cdot 1{,}06^2 = 500\\,000 \\cdot 1{,}1236 = 561\\,800 \\text{ Ft.}$$
- **Zöld Bank (egyszerű kamat mínusz díj):**
  Éves kamat: $500\\,000 \\cdot 0{,}08 = 40\\,000$ Ft.
  Két év után: $500\\,000 + 2 \\cdot 40\\,000 - 12\\,000 = 568\\,000$ Ft.

Különbség: $568\\,000 - 561\\,800 = \\mathbf{6\\,200 \\text{ Ft}}$ a **Zöld Bank** javára.

*A 8 000 Ft akkor jön ki, ha a Kék Bankot is egyszerű kamattal számoljuk ($560\\,000$ Ft); a 9 400 Ft pedig ha a Zöld Bankot tévesen kamatos kamattal ($571\\,200$ Ft).*`
    }
  }
};
