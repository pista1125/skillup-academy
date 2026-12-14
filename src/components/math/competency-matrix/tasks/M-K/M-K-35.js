export default {
  id: 'M-K-35',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.5',
      title: 'Sütivásár — kijön a focilabda?',
      difficulty: 6,
      scenario: 'A 4.b osztály sütivásárt rendezett: **18 szelet** sütit adtak el darabonként **350 Ft**-ért, és **2 400 Ft**-ért limonádét. Az alapanyagok **3 100 Ft**-ba kerültek. A megmaradó haszonból egy **6 000 Ft**-os focilabdát szeretnének venni.',
      question: 'Melyik állítás **igaz**?',
      visual: {
        type: 'table',
        caption: 'Sütivásár elszámolása',
        headers: ['Tétel', 'Összeg'],
        rows: [
          ['Süti eladás (18 db × 350 Ft)', '?'],
          ['Limonádé eladás', '2 400 Ft'],
          ['Alapanyagok ára (kiadás)', '3 100 Ft']
        ]
      },
      options: [
        'Meg tudják venni a labdát, és 400 Ft marad.',
        'Pontosan 6 000 Ft haszon marad, így kijön a labda.',
        '400 Ft még hiányzik a labdához.',
        '1 400 Ft még hiányzik a labdához.'
      ],
      answer: '400 Ft még hiányzik a labdához.',
      keywords: ['bevétel', 'kiadás', 'állítás értékelése'],
      solution: `Számoljuk ki a süti eladásából származó bevételt:
18 · 350 = 10 · 350 + 8 · 350 = 3 500 + 2 800 = **6 300 Ft**.

Összes bevétel a limonádéval együtt:
6 300 + 2 400 = **8 700 Ft**.

Vonjuk le az alapanyagok árát:
8 700 − 3 100 = **5 600 Ft** haszon.

A 6 000 Ft-os labdához még hiányzik:
6 000 − 5 600 = **400 Ft**.

*Vigyázz: a 3 100 Ft-os kiadást le kell vonni a bevételből, különben tévesen úgy tűnne, hogy bőven kijön a labda!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Befektetés — veszteség és nyereség',
      difficulty: 7,
      scenario: 'Péter **100 000 Ft**-ot fektet be. Első évben **20%-ot veszít**, második évben a **megmaradt összeg 25%-kal nő**.',
      question: 'Mennyi pénze lesz a **második év végén**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. év vége',
            formula: '100000 × 0.80',
            result: '80 000 Ft'
          },
          {
            label: '2. év vége',
            formula: '80000 × 1.25',
            result: '100 000 Ft'
          }
        ]
      },
      options: ['95 000 Ft', '100 000 Ft', '105 000 Ft', '125 000 Ft'],
      answer: '100 000 Ft',
      keywords: ['százalékszámítás', 'befektetés'],
      solution: `1. év: $100000 \\cdot 0{,}8 = 80\\,000$.

2. év: $80000 \\cdot 1{,}25 = \\mathbf{100\\,000}$ Ft.

*Érdekes: 20% veszteség után 25% nyereség visszaadja az eredeti összeget.*`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Részvényárfolyam — visszatért-e az eredeti értékre?',
      difficulty: 7,
      scenario: 'Egy vállalat részvényének árfolyama az év négy negyedévében a táblázat szerint változott. Minden százalékos változás az **előző negyedév végi** árfolyamhoz képest értendő.',
      question: 'Hogyan viszonyul az év végi árfolyam az év elejihez?',
      visual: {
        type: 'table',
        caption: 'Negyedéves árfolyamváltozások',
        headers: ['Időszak', 'I. negyedév', 'II. negyedév', 'III. negyedév', 'IV. negyedév'],
        rows: [
          ['Változás', '−20%', '+25%', '−10%', '+10%']
        ]
      },
      options: [
        '1%-kal alacsonyabb az év elejinél',
        'Pontosan megegyezik az év elejivel',
        '5%-kal magasabb az év elejinél',
        '5%-kal alacsonyabb az év elejinél'
      ],
      answer: '1%-kal alacsonyabb az év elejinél',
      keywords: ['százalékszámítás', 'szorzótényező', 'értékelés'],
      solution: `Jelölje az év eleji árfolyamot $100\\%$ (vagy $1$). Szorozzuk össze a négy negyedév szorzótényezőit:
$$1 \\cdot 0{,}80 \\cdot 1{,}25 \\cdot 0{,}90 \\cdot 1{,}10$$

- Az első két negyedév után: $0{,}80 \\cdot 1{,}25 = 1{,}00$ (itt valóban visszatért 100%-ra!).
- A harmadik és negyedik negyedév után: $1{,}00 \\cdot 0{,}90 \\cdot 1{,}10 = 0{,}99 = 99\\%$.

Az év végi árfolyam tehát **1%-kal alacsonyabb** az év elejinél.

*A „pontosan megegyezik” csapda: a −10% és a +10% nem oltja ki egymást, mert a +10% már a kisebb (90%-os) alapra számítódik. A +5% a százalékok téves összeadásából ($-20+25-10+10$) adódik.*`
    }
  }
};
