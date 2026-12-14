export default {
  id: 'H-A-19',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.4',
      title: 'Kerékpártúra pihenővel',
      difficulty: 4,
      scenario: 'Misi egyenletes tempóban teker: **4 km-t 15 perc alatt** tesz meg. A nagymamája **12 km-re** lakik, és Misi útközben tart egy **10 perces** pihenőt is.',
      question: 'Mennyi idő alatt ér el Misi a nagymamájához?',
      visual: {
        type: 'table',
        caption: 'Misi kerékpározása',
        headers: ['Távolság', 'Tekerési idő'],
        rows: [
          ['4 km', '15 perc'],
          ['8 km', '30 perc'],
          ['12 km', '?']
        ]
      },
      options: ['45 perc', '50 perc', '55 perc', '60 perc'],
      answer: '55 perc',
      keywords: ['arányosság', 'idő', 'kétlépéses probléma'],
      solution: `1. A 12 km pontosan 3-szorosa a 4 km-nek (12 : 4 = 3), ezért a tekerési idő:
   3 · 15 = **45 perc**

2. Ehhez hozzá kell adni a 10 perces pihenőt is:
   45 + 10 = **55 perc**

*Vigyázz: a 45 perc csak a tekerés ideje, a pihenőről ne feledkezz meg!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'ÁFA — nettó ár',
      difficulty: 4,
      scenario: 'Egy termék ára ÁFA-val **25 400 Ft**. Az ÁFA **27%**.',
      question: 'Mennyi a **nettó ár**? (kerekíts egészre)',
      visual: {
        type: 'formula',
        formula: 'bruttó = nettó · 1,27',
        variables: [
          {
            name: 'bruttó',
            desc: '25 400 Ft'
          }
        ],
        example: {
          'nettó': '?'
        }
      },
      options: ['18 500 Ft', '20 000 Ft', '21 500 Ft', '24 000 Ft'],
      answer: '20 000 Ft',
      keywords: ['százalékalap', 'ÁFA'],
      solution: '$25\\,400 \\div 1{,}27 = \\mathbf{20\\,000}$ Ft.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Laptop ára — mennyi az ÁFA?',
      difficulty: 5,
      scenario: 'Egy laptop bruttó (27% ÁFÁ-t tartalmazó) eladási ára **254 000 Ft**. A bruttó árat úgy kapjuk, hogy a nettó árat megnöveljük a 27%-ával.',
      question: 'Hány forint **ÁFA-t** tartalmaz a laptop ára?',
      visual: {
        type: 'formula',
        formula: 'Bruttó ár = Nettó ár · 1,27',
        variables: [
          {
            name: 'Bruttó ár',
            desc: '254 000 Ft (127%)'
          },
          {
            name: 'ÁFA',
            desc: 'Bruttó ár − Nettó ár'
          }
        ]
      },
      options: ['54 000 Ft', '68 580 Ft', '185 420 Ft', '200 000 Ft'],
      answer: '54 000 Ft',
      keywords: ['százalékalap', 'ÁFA', 'bruttó és nettó ár'],
      solution: `A bruttó ár a nettó ár $127\\%$-a, így a nettó ár:
$$\\text{Nettó ár} = 254\\,000 : 1{,}27 = 200\\,000\\text{ Ft}.$$

Az ÁFA összege a bruttó és a nettó ár különbsége:
$$\\text{ÁFA} = 254\\,000 - 200\\,000 = \\mathbf{54\\,000}\\text{ Ft}.$$

*A 68 580 Ft a legtipikusabb hiba: a bruttó ár 27%-át ($254\\,000 \\cdot 0{,}27$) számolja ki, holott a 27% a nettó árra vetül. A 200 000 Ft maga a nettó ár.*`
    }
  }
};
