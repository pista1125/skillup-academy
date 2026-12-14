export default {
  id: 'H-T-44',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Kutyatáp adagolása',
      difficulty: 2,
      scenario: 'Mogyoró, a kiskutya naponta **4 kanál** tápot kap.',
      question: 'Hány kanál tápot kap Mogyoró **5 nap** alatt?',
      visual: {
        type: 'table',
        caption: 'Napi etetés',
        headers: ['Napok száma', '1 nap', '2 nap', '3 nap', '5 nap'],
        rows: [
          ['Táp (kanál)', '4', '8', '12', '?']
        ]
      },
      options: ['16 kanál', '18 kanál', '20 kanál', '24 kanál'],
      answer: '20 kanál',
      keywords: ['arányosság', 'táblázat', 'szorzás'],
      solution: `Naponta 4 kanál tápot kap, így 5 nap alatt:

5 · 4 = **20 kanál** táp fogy el.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Vitaminadagolás — recept',
      difficulty: 2,
      scenario: 'Egy multivitamin tabletta naponta 3-szor, négy napon át szedendő.',
      question: 'Hány tabletta fogy el **4 nap alatt**?',
      visual: {
        type: 'recipe',
        title: 'Napi adag',
        ingredients: [
          {
            name: 'Tabletta',
            amount: '3 db / nap'
          },
          {
            name: 'Kezelés időtartama',
            amount: '4 nap'
          }
        ]
      },
      options: ['7', '9', '10', '12'],
      answer: '12',
      keywords: ['szorzás', 'adagolás'],
      solution: '$3 \\cdot 4 = 12$ tabletta.'
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Palacsintatészta arányosítása',
      difficulty: 2,
      scenario: 'Egy palacsintarecept **4 főre** adja meg a hozzávalókat. Az osztályfőnöki órára **10 főre** szeretnének sütni ugyanilyen arányban.',
      question: 'Hány gramm lisztre lesz szükség **10 főre**?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 10,
        ingredients: [
          {
            name: 'Liszt',
            amount: 240,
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
        ],
        highlight: 'Liszt'
      },
      options: ['480 g', '540 g', '600 g', '720 g'],
      answer: '600 g',
      keywords: ['arány nem 1-hez', 'egyenes arányosság', 'recept'],
      solution: `A létszámok aránya $\\dfrac{10}{4} = 2{,}5$, vagyis minden hozzávalóból $2{,}5$-szeres mennyiség kell:
$$240 \\cdot 2{,}5 = \\mathbf{600}\\text{ g liszt.}$$

(Másik út: 1 főre $240 : 4 = 60$ g, 10 főre $10 \\cdot 60 = 600$ g.)

*A 480 g csak 8 főre (kétszeres adagra) lenne elég.*`
    }
  }
};
