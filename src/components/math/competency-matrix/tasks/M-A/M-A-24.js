export default {
  id: 'M-A-24',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '2.2',
      title: 'Buszok közös indulása',
      difficulty: 6,
      scenario: 'A végállomásról reggel **8:00-kor** egyszerre indul az 1-es és a 2-es busz. Az 1-es busz **12 percenként**, a 2-es busz **15 percenként** indul újra.',
      question: 'Mikor indulnak el legközelebb **ismét egyszerre**?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Közös indulás',
            h: 8,
            m: 0
          }
        ]
      },
      options: ['08:30', '08:45', '09:00', '09:12'],
      answer: '09:00',
      keywords: ['közös többszörös', 'időszámítás', 'menetrend'],
      solution: `Írjuk fel, hány perc múlva indulnak újra az egyes buszok!

- 1-es busz (12 percenként): 12, 24, 36, 48, **60** perc múlva.
- 2-es busz (15 percenként): 15, 30, 45, **60** perc múlva.

Legközelebb **60 perc** (vagyis 1 óra) múlva indulnak újra egyszerre:
08:00 + 1 óra = **09:00**.`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Recept — arány bővítése',
      difficulty: 4,
      scenario: 'Egy palacsintarecept **4 főre** a következő: **200 g liszt, 400 ml tej, 2 tojás**. A születésnapon **10 főre** akarnak főzni.',
      question: 'Hány **gramm lisztre** lesz szükség?',
      visual: {
        type: 'recipe',
        caption: 'Palacsinta recept (4 → 10 fő)',
        rows: [
          {
            name: 'Liszt',
            amount: '200 g',
            scaled: '? g'
          },
          {
            name: 'Tej',
            amount: '400 ml'
          },
          {
            name: 'Tojás',
            amount: '2 db'
          }
        ]
      },
      options: ['400 g', '450 g', '500 g', '600 g'],
      answer: '500 g',
      keywords: ['arányosság', 'recept', 'főzés'],
      solution: '1 főre: $200/4 = 50$ g. 10 főre: $50 \\cdot 10 = \\mathbf{500}$ g.'
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '2.4',
      title: 'Süteménykészítés a kamra készletéből',
      difficulty: 4,
      scenario: 'Egy **8 szeletes** kakaós süteményhez szükséges alapanyagokat a receptkártya mutatja. Otthon a kamrában **1 000 g liszt**, **400 g cukor** és **12 tojás** van.',
      question: 'Legfeljebb hány **szelet** sütemény készíthető el, ha csak egész adagokat sütnek?',
      visual: {
        type: 'recipe',
        servingsOriginal: 8,
        ingredients: [
          {
            name: 'Liszt',
            amount: 250,
            unit: 'g'
          },
          {
            name: 'Cukor',
            amount: 120,
            unit: 'g'
          },
          {
            name: 'Tojás',
            amount: 3,
            unit: 'db'
          }
        ]
      },
      options: ['20 szelet', '24 szelet', '27 szelet', '32 szelet'],
      answer: '24 szelet',
      keywords: ['arányszámítás', 'recept', 'szűk keresztmetszet'],
      solution: `Nézzük meg, mindegyik alapanyag hány teljes adagra elegendő:
- **Liszt:** $1\\,000 : 250 = 4$ adag,
- **Cukor:** $400 : 120 = 3{,}33\\ldots \\to \\mathbf{3}$ teljes adag,
- **Tojás:** $12 : 3 = 4$ adag.

A cukor szab határt, ezért legfeljebb **3 teljes adag** süthető:
$3 \\cdot 8 = \\mathbf{24}$ szelet.

*A 32 szelet (4 adag) a liszt vagy a tojás alapján jönne ki, de ehhez 480 g cukorra lenne szükség.*`
    }
  }
};
