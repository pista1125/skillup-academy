export default {
  id: 'H-A-05',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Kirándulótérkép léptéke',
      difficulty: 4,
      scenario: 'A kirándulótérképen **2 cm** a valóságban **500 métert** jelent. A kilátó és a forrás közötti út a térképen **6 cm** hosszú.',
      question: 'Hány méter a kilátó és a forrás közötti út a valóságban?',
      visual: {
        type: 'table',
        caption: 'Térképi és valódi távolság',
        headers: ['Térképen', 'Valóságban'],
        rows: [
          ['2 cm', '500 m'],
          ['4 cm', '1000 m'],
          ['6 cm', '?']
        ]
      },
      options: ['1200 m', '1500 m', '2000 m', '3000 m'],
      answer: '1500 m',
      keywords: ['méretarány', 'lépték', 'térkép'],
      solution: `Nézzük meg, hányszorosa a 6 cm a 2 cm-nek!
- 6 : 2 = **3-szorosa**

Ezért a valódi távolság is 3-szorosa az 500 méternek:
- 3 · 500 = **1500 m**

*Vigyázz: a 3000 m akkor lenne jó, ha 1 cm jelentene 500 m-t, nem 2 cm!*`
    },
    6: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Térkép méretaránya',
      difficulty: 4,
      scenario: 'Egy térkép méretaránya **1 : 50 000**. A térképen két falu távolsága **6 cm**.',
      question: 'Hány **kilométer** a két falu valódi távolsága?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Térképen',
            formula: 'd = 6 cm',
            result: ''
          },
          {
            label: 'Valóságban',
            formula: 'D = 6 · 50000 cm',
            result: '= ? km'
          }
        ]
      },
      options: ['0,3 km', '3 km', '30 km', '300 km'],
      answer: '3 km',
      keywords: ['méretarány', 'arányosság', 'mértékegység'],
      solution: `**Méretarány alkalmazása:**

$6 \\cdot 50\\,000 = 300\\,000$ cm.

Átváltás: $300\\,000$ cm $= 3\\,000$ m $= \\mathbf{3}$ km.`
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Mikroszkópos felvétel — nagyítás váltása',
      difficulty: 5,
      scenario: 'Biológiaórán egy egysejtűről **24 000 : 1** nagyítású mikroszkópos felvétel készült, amelyen a sejt hossza **7,2 cm**. A tanulóknak a füzetükbe ugyanezt a sejtet **15 000 : 1** nagyításban kell lerajzolniuk.',
      question: 'Milyen hosszú lesz a sejt a tanulók rajzán?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Mikroszkópos felvétel',
            formula: 'nagyítás: 24 000 : 1',
            result: '7,2 cm'
          },
          {
            label: 'Füzetrajz',
            formula: 'nagyítás: 15 000 : 1',
            result: '? cm'
          }
        ]
      },
      options: ['4,2 cm', '4,5 cm', '5,4 cm', '11,52 cm'],
      answer: '4,5 cm',
      keywords: ['méretarány', 'nagyítás', 'arányszámítás'],
      solution: `A füzetrajz nagyítása kisebb a felvételénél, méghozzá a két nagyítás hányadosa:
$$\\frac{15\\,000}{24\\,000} = \\frac{15}{24} = \\frac{5}{8} = 0{,}625.$$

A rajzon a sejt hossza:
$$7{,}2 \\cdot \\frac{5}{8} = 0{,}9 \\cdot 5 = \\mathbf{4{,}5}\\text{ cm}.$$

*A 11,52 cm akkor adódna, ha fordítva osztanánk ($24\\,000 : 15\\,000 = 1{,}6$), pedig kisebb nagyításhoz kisebb rajz tartozik.*`
    }
  }
};
