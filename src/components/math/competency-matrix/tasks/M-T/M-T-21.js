export default {
  id: 'M-T-21',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '1.4',
      title: 'Limonádé kancsóban',
      difficulty: 3,
      scenario: 'Egy kancsó limonádéhoz **3 citrom** és **2 kanál méz** kell. Lili **4 kancsó** limonádét készít a vendégeknek.',
      question: 'Hány **citromra** lesz szüksége?',
      visual: {
        type: 'recipe',
        servingsOriginal: 1,
        servingsTarget: 4,
        ingredients: [
          {
            name: 'Citrom',
            amount: 3,
            unit: 'db'
          },
          {
            name: 'Méz',
            amount: 2,
            unit: 'kanál'
          },
          {
            name: 'Víz',
            amount: 1,
            unit: 'liter'
          }
        ],
        highlight: 'Citrom'
      },
      options: ['7 db', '8 db', '12 db', '15 db'],
      answer: '12 db',
      keywords: ['arány', 'szorzás', 'recept'],
      solution: `1 kancsóhoz 3 citrom kell, ezért 4 kancsóhoz négyszer annyi:

4 · 3 = **12 db** citrom.`
    },
    6: {
      contentSub: '1.1.1',
      thinkingSub: '1.2',
      title: 'Számegyenes — 4/6',
      difficulty: 2,
      scenario: 'A számegyenesen 0 és 1 között 6 egyenlő részre osztottuk a szakaszt.',
      question: 'Melyik pont jelöli a(z) $\\tfrac{4}{6}$-ot?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 1,
        divisions: 6,
        points: [
          {
            x: 0.5,
            label: 'A'
          },
          {
            x: 0.6666666666666666,
            label: 'B'
          },
          {
            x: 0.8333333333333334,
            label: 'C'
          }
        ]
      },
      options: ['A', 'B', 'C'],
      answer: 'B',
      keywords: ['számegyenes', 'tört'],
      solution: `Az $\\tfrac{4/6}$ = 0,67 — a **4.** osztáspont.

**B pont.**`
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '1.4',
      title: 'Csillagászati távolság normálalakból',
      difficulty: 2,
      scenario: 'A Föld és a Hold távolsága a Hold földtávoli pontjában megközelítőleg **$4{,}05 \\cdot 10^5$ km**.',
      question: 'Hány kilométer ez a távolság közönséges alakban leírva?',
      options: ['405 000 km', '40 500 km', '4 050 000 km', '4 050 km'],
      answer: '405 000 km',
      keywords: ['normálalak', 'hatványozás', 'helyi érték'],
      solution: `Mivel $10^5 = 100\\,000$, a tizedesvesszőt $5$ helyi értékkel jobbra toljuk:

$4{,}05 \\cdot 100\\,000 = \\mathbf{405\\,000}\\text{ km}$.

*Két lépésben: $4{,}05 \\cdot 100 = 405$, majd még három nulla kerül a végére.*`
    }
  }
};
