export default {
  id: 'H-A-17',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '2.4',
      title: 'Kockatornyok összes kockája',
      difficulty: 4,
      scenario: 'Peti egymás mellé **6 tornyot** épít fakockákból. Az 1. toronyban **2**, a 2.-ban **4**, a 3.-ban **6**, a 4.-ben **8** kocka van, és minden további torony 2 kockával magasabb az előzőnél.',
      question: 'Hány fakockát használt fel Peti a **6 toronyhoz összesen**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. torony',
            count: 2
          },
          {
            label: '2. torony',
            count: 4
          },
          {
            label: '3. torony',
            count: 6
          },
          {
            label: '4. torony',
            count: 8
          }
        ]
      },
      options: ['30 db', '36 db', '42 db', '48 db'],
      answer: '42 db',
      keywords: ['sorozat összege', 'szabálykövetés', 'összeadás'],
      solution: `Írjuk fel mind a 6 torony kockaszámát:
- 2, 4, 6, 8, 10, 12

Adjuk össze őket párba állítva:
- (2 + 12) + (4 + 10) + (6 + 8) = 14 + 14 + 14 = **42 db**

*Vigyázz: a 30 db csak az első 5 torony összege!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Kamatszámítás — éves',
      difficulty: 4,
      scenario: 'Egy bank évi **5%** kamatot ír jóvá a betétre. Egy év alatt **2500 Ft** kamat keletkezett.',
      question: 'Mekkora volt a **betét**?',
      visual: {
        type: 'formula',
        formula: 'kamat = 5% · betét',
        variables: [
          {
            name: 'kamat',
            desc: '2500 Ft'
          }
        ],
        example: {
          'betét': '?'
        }
      },
      options: ['40 000 Ft', '45 000 Ft', '50 000 Ft', '55 000 Ft'],
      answer: '50 000 Ft',
      keywords: ['százalékalap', 'kamat'],
      solution: '$5\\% = 2500$ → $1\\% = 500$. $100\\% = \\mathbf{50\\,000}$ Ft.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Takarékszámla — kamatos kamat',
      difficulty: 5,
      scenario: 'Bálint **200 000 Ft**-ot helyez el egy takarékszámlán **évi 5%-os kamatos kamatra** (a kamatot minden év végén hozzáírják a tőkéhez, és a következő évben már az is kamatozik).',
      question: 'Mennyi pénz lesz Bálint számláján pontosan **2 év** múlva?',
      visual: {
        type: 'formula',
        formula: 'Tₙ = T₀ · (1 + p/100)ⁿ',
        variables: [
          {
            name: 'T₀',
            desc: 'kezdőtőke = 200 000 Ft'
          },
          {
            name: 'p',
            desc: 'éves kamatláb = 5%'
          },
          {
            name: 'n',
            desc: 'futamidő = 2 év'
          }
        ]
      },
      options: ['210 000 Ft', '220 000 Ft', '220 500 Ft', '225 000 Ft'],
      answer: '220 500 Ft',
      keywords: ['kamatos kamat', 'százalékszámítás', 'hatványozás'],
      solution: `1. év végén: $200\\,000 \\cdot 1{,}05 = 210\\,000$ Ft.

2. év végén a megnövelt összeg kamatozik tovább 5%-kal:
$$T_2 = 200\\,000 \\cdot 1{,}05^2 = 210\\,000 \\cdot 1{,}05 = \\mathbf{220\\,500}\\text{ Ft}.$$

*A 220 000 Ft egyszerű kamatozással jönne ki (mindkét évben csak az eredeti 200 000 Ft után számolt 10 000 Ft kamat), a 220 500 Ft-ban a +500 Ft a kamat kamata.*`
    }
  }
};
