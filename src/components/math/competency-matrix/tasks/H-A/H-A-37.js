export default {
  id: 'H-A-37',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '2.3',
      title: 'Gondoltam egy számra',
      difficulty: 3,
      scenario: 'Bálint így játszik a húgával: „Gondoltam egy számra. Megszoroztam **4-gyel**, majd hozzáadtam **12-t**, és **40**-et kaptam.”',
      question: 'Melyik számra gondolt Bálint?',
      visual: {
        type: 'formula',
        formula: '□ · 4 + 12 = 40',
        variables: [
          {
            name: '□',
            desc: 'a gondolt szám'
          }
        ]
      },
      options: ['6-ra', '7-re', '8-ra', '13-ra'],
      answer: '7-re',
      keywords: ['nyitott mondat', 'gondoltam egy számra', 'visszafelé számolás'],
      solution: `Fejtsük meg visszafelé a műveleteket!
1. Mielőtt hozzáadta a 12-t, ennyi volt: 40 − 12 = 28.
2. Mielőtt megszorozta 4-gyel, ennyi volt: 28 : 4 = **7-re** gondolt.

Ellenőrzés: 7 · 4 + 12 = 28 + 12 = 40.

*Vigyázz: a 13 akkor jön ki, ha 40 + 12-vel számolsz kivonás helyett!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Kamat — 2 év',
      difficulty: 5,
      scenario: 'Egy betétre évi **4% kamatos kamat** jár. A kezdőtőke **20 000 Ft**.',
      question: 'Mennyi lesz a betét **2 év** múlva? (kerekíts egészre)',
      visual: {
        type: 'formula',
        formula: 'T_n = T_0 · (1 + p)^n',
        variables: [
          {
            name: 'T_0',
            desc: '20 000'
          },
          {
            name: 'p',
            desc: '0,04'
          },
          {
            name: 'n',
            desc: '2'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['21 200 Ft', '21 632 Ft', '21 800 Ft', '22 000 Ft'],
      answer: '21 632 Ft',
      keywords: ['kamatos kamat', 'százalék'],
      solution: '$20\\,000 \\cdot 1{,}04^2 = 20\\,000 \\cdot 1{,}0816 = \\mathbf{21\\,632}$ Ft.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Takarékbetét kamatos kamattal',
      difficulty: 5,
      scenario: 'Bence **120 000 Ft**-ot helyez el egy bankbetétbe, amely évi **5% kamatos kamatot** fizet (az első év végén jóváírt kamat is kamatozik a második évben).',
      question: 'Mennyi pénze lesz a betétben pontosan **2 év** múlva?',
      visual: {
        type: 'formula',
        formula: 'Tₙ = T₀ · (1 + p/100)ⁿ',
        variables: [
          {
            name: 'T₀',
            desc: 'kezdőtőke (120 000 Ft)'
          },
          {
            name: 'p',
            desc: 'éves kamatláb (5%)'
          },
          {
            name: 'n',
            desc: 'évek száma (2)'
          }
        ]
      },
      options: ['126 000 Ft', '132 000 Ft', '132 300 Ft', '135 000 Ft'],
      answer: '132 300 Ft',
      keywords: ['kamatos kamat', 'képlet alkalmazása', 'százalék'],
      solution: `Helyettesítsünk a kamatos kamat képletébe:
$$T_2 = 120\\,000 \\cdot \\left(1 + \\frac{5}{100}\\right)^2 = 120\\,000 \\cdot 1{,}05^2$$

Lépésenként:
- 1. év végén: $120\\,000 \\cdot 1{,}05 = 126\\,000\\text{ Ft}$,
- 2. év végén: $126\\,000 \\cdot 1{,}05 = \\mathbf{132\\,300}\\text{ Ft}$.

*A 132 000 Ft egyszerű kamattal jön ki ($120\\,000 + 2 \\cdot 6000$), figyelmen kívül hagyva a 6000 Ft kamatának kamatát (300 Ft).*`
    }
  }
};
