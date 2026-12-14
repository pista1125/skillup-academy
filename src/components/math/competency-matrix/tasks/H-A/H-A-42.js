export default {
  id: 'H-A-42',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Gofri receptje 12 főre',
      difficulty: 3,
      scenario: 'Anyával gofrit sütünk a szülinapi bulira. A szakácskönyv receptje **4 főre** szól, de mi **12 főre** szeretnénk sütni.',
      question: 'Hány gramm **lisztre** lesz szükség 12 főre?',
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
            amount: 300,
            unit: 'ml'
          },
          {
            name: 'Tojás',
            amount: 2,
            unit: 'db'
          }
        ]
      },
      options: ['500 g', '750 g', '900 g', '1 000 g'],
      answer: '750 g',
      keywords: ['recept', 'arányosság', 'szorzás'],
      solution: `Hányszor több emberre sütünk, mint a receptben?
- 12 : 4 = **3-szor** annyi főre.

Ezért minden hozzávalóból 3-szor annyi kell. A liszt mennyisége:
- 250 · 3 = **750 g**.`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Recept arányosítás — palacsinta',
      difficulty: 4,
      scenario: 'Egy palacsintarecept **4 személyre** 250 g lisztet kér.',
      question: 'Hány g liszt kell **10 személyre**?',
      visual: {
        type: 'recipe',
        title: 'Palacsinta alapanyagok',
        ingredients: [
          {
            name: 'Liszt (4 fő)',
            amount: '250 g'
          },
          {
            name: 'Kért fő',
            amount: '10 fő'
          }
        ]
      },
      options: ['500 g', '600 g', '625 g', '750 g'],
      answer: '625 g',
      keywords: ['arány', 'recept'],
      solution: '$250 \\div 4 \\cdot 10 = 62{,}5 \\cdot 10 = \\mathbf{625}$ g.'
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Fékút vizes és száraz aszfalton',
      difficulty: 5,
      scenario: 'Egy autóteszten vizes aszfalton egy személyautó fékútja **1,6-szor olyan hosszú**, mint száraz aszfalton. Egy méretarányos rajzon a vizes aszfalton mért fékutat egy **12 cm** hosszú szakasz jelöli.',
      question: 'Hány centiméter hosszú szakasz jelöli ugyanazon a rajzon a **száraz** aszfalton mért fékutat?',
      visual: {
        type: 'figure',
        width: 14,
        height: 4,
        shapes: [
          {
            kind: 'text',
            at: [7, 3.3],
            text: 'Vizes aszfalt (1,6-szoros fékút): 12 cm',
            size: 12,
            color: '#1e40af'
          },
          {
            kind: 'line',
            from: [1, 2.7],
            to: [13, 2.7],
            color: '#2563eb',
            width: 4
          },
          {
            kind: 'point',
            at: [1, 2.7],
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [13, 2.7],
            color: '#1e40af'
          },
          {
            kind: 'text',
            at: [4.75, 1.4],
            text: 'Száraz aszfalt: ? cm',
            size: 12,
            color: '#dc2626'
          },
          {
            kind: 'line',
            from: [1, 0.8],
            to: [8.5, 0.8],
            color: '#ef4444',
            width: 4,
            dashed: true
          },
          {
            kind: 'point',
            at: [1, 0.8],
            color: '#dc2626'
          }
        ]
      },
      options: ['6,4 cm', '7,5 cm', '10,4 cm', '19,2 cm'],
      answer: '7,5 cm',
      keywords: ['méretarány nem 1-hez', 'arányosság', 'szakasz hossza'],
      solution: `A vizes aszfalt fékútja a száraz aszfalt fékútjának $1{,}6$-szorosa, ezért a rajzon is ugyanilyen arányban állnak egymással:
$$1{,}6 \\cdot x = 12$$
$$x = 12 : 1{,}6 = 120 : 16 = \\mathbf{7{,}5}\\text{ cm}.$$

*A 19,2 cm a leggyakoribb csapda ($12 \\cdot 1{,}6$ — szorzás osztás helyett), a 10,4 cm pedig téves kivonás ($12 - 1{,}6$).*`
    }
  }
};
