export default {
  id: 'M-A-07',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.4',
      thinkingSub: '2.3',
      title: 'Túraútvonal a térképen',
      difficulty: 4,
      scenario: 'Egy kirándulótérképen **1 cm** a valóságban **200 m**-t jelent. A tábor és a tó közötti ösvény a térképen **7 cm** hosszú.',
      question: 'Hány méter hosszú ez az ösvény a valóságban?',
      visual: {
        type: 'formula',
        formula: '1 cm a térképen = 200 m a valóságban',
        variables: [
          {
            name: 'Térképen mért út',
            desc: '7 cm'
          }
        ]
      },
      options: ['1 200 m', '1 400 m', '1 600 m', '2 100 m'],
      answer: '1 400 m',
      keywords: ['méretarány', 'térkép', 'szorzás'],
      solution: `Minden egyes centiméter 200 métert ér a valóságban.

7 cm esetén:
7 · 200 = **1 400 m**.`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '2.3',
      title: 'Térkép méretaránya',
      difficulty: 4,
      scenario: 'Egy turistatérkép méretaránya **1 : 50 000**. Két falu között a térképen mért távolság **6 cm**.',
      question: 'Mekkora a valódi távolság a két falu között?',
      visual: {
        type: 'formula',
        formula: 'valódi = mért · méretarány',
        variables: [
          {
            name: 'mért',
            desc: 'térképen mért hossz (cm)'
          },
          {
            name: 'méretarány',
            desc: '1 cm ↔ 50 000 cm = 500 m'
          }
        ],
        example: {
          'mért_cm': 6
        }
      },
      options: ['300 m', '3 km', '30 km', '300 km'],
      answer: '3 km',
      keywords: ['méretarány', 'mértékegység-átváltás'],
      solution: `**Méretarány alkalmazása:**

1. $6$ cm a térképen → $6 \\cdot 50\\,000 = 300\\,000$ cm a valóságban.
2. Átváltás: $300\\,000$ cm $= 3000$ m $= 3$ km.

**A helyes válasz: 3 km.**`
    },
    8: {
      contentSub: '1.2.4',
      thinkingSub: '2.4',
      title: 'Túraútvonal a turistatérképen',
      difficulty: 5,
      scenario: 'Egy **1 : 40 000** méretarányú turistatérképen a kilátó és a menedékház közötti ösvény hossza **20 cm**. Egy osztály átlagosan **5 km/h** sebességgel halad ezen a szakaszon.',
      question: 'Hány perc alatt teszi meg az osztály a távot?',
      visual: {
        type: 'table',
        caption: 'Túraadatok',
        headers: ['Adat', 'Érték'],
        rows: [
          ['Méretarány', '1 : 40 000'],
          ['Térképi távolság', '20 cm'],
          ['Átlagsebesség', '5 km/h']
        ]
      },
      options: ['66 perc', '80 perc', '96 perc', '120 perc'],
      answer: '96 perc',
      keywords: ['méretarány', 'mértékegység-átváltás', 'időszámítás'],
      solution: `**Valódi távolság:**
$20 \\cdot 40\\,000 = 800\\,000\\text{ cm} = 8\\,000\\text{ m} = 8\\text{ km}$.

**Menetidő:**
$t = 8 : 5 = 1{,}6\\text{ óra}$.

**Átváltás percre:** $1{,}6 \\cdot 60 = \\mathbf{96}$ perc (1 óra 36 perc).

*A 66 perc a leggyakoribb csapda: az 1,6 óra nem 1 óra 6 perc, hanem $1\\text{ óra} + 0{,}6 \\cdot 60\\text{ perc} = 1\\text{ óra } 36\\text{ perc}$.*`
    }
  }
};
