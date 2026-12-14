export default {
  id: 'H-A-15',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.2',
      title: 'Tábori szendvicsek',
      difficulty: 2,
      scenario: 'Az erdei iskolában minden gyerek ugyanannyi szendvicset kap egy napra. A táblázatban két kisebb csoport adatai láthatók.',
      question: 'Hány szendvicset kell készíteni **9 gyereknek**?',
      visual: {
        type: 'table',
        caption: 'Napi szendvicsadag',
        headers: ['Gyerekek száma', 'Szendvicsek száma'],
        rows: [
          ['3 gyerek', '12 db'],
          ['5 gyerek', '20 db'],
          ['9 gyerek', '?']
        ]
      },
      options: ['27 db', '32 db', '36 db', '40 db'],
      answer: '36 db',
      keywords: ['arányosság', 'táblázat', 'szorzás'],
      solution: `Nézzük meg, hány szendvics jut **1 gyerekre**:
- 12 : 3 = **4 db** (és 20 : 5 = 4 db, valóban ugyanannyi!)

9 gyereknek:
- 9 · 4 = **36 szendvics**`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Százalékalap — 25% = 7',
      difficulty: 4,
      scenario: 'Egy osztály **25%-a** 7 tanuló.',
      question: 'Hány tanuló jár az osztályba?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: '25%',
            value: 25,
            color: '#ec4899'
          },
          {
            label: '75%',
            value: 75,
            color: '#2563eb'
          }
        ]
      },
      options: ['23', '28', '33', '38'],
      answer: '28',
      keywords: ['százalékalap'],
      solution: '25% = 7 → 1% = $0.28$. 100% = **28**.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '2.3',
      title: 'Trapéz alakú telek — képlet átrendezése',
      difficulty: 5,
      scenario: 'Egy trapéz alakú építési telek területe **168 m²**, a két párhuzamos oldala közötti távolság (magassága) **12 m**, az egyik párhuzamos oldala pedig **11 m** hosszú.',
      question: 'Milyen hosszú a telek másik párhuzamos oldala ($c$)?',
      visual: {
        type: 'formula',
        formula: 'T = (a + c) · m / 2',
        variables: [
          {
            name: 'T',
            desc: 'terület = 168 m²'
          },
          {
            name: 'a',
            desc: 'egyik alap = 11 m'
          },
          {
            name: 'm',
            desc: 'magasság = 12 m'
          }
        ]
      },
      options: ['3 m', '17 m', '25 m', '28 m'],
      answer: '17 m',
      keywords: ['képlet átrendezése', 'trapéz területe', 'egyenlet'],
      solution: `Rendezzük át a területképletet $c$-re:
$$2T = (a + c) \\cdot m \\implies a + c = \\frac{2T}{m} \\implies c = \\frac{2T}{m} - a.$$

Behelyettesítve:
$$c = \\frac{2 \\cdot 168}{12} - 11 = \\frac{336}{12} - 11 = 28 - 11 = \\mathbf{17}\\text{ m}.$$

*A 3 m akkor jön ki, ha elfelejtjük 2-vel megszorozni a területet ($168 : 12 - 11 = 3$); a 28 m pedig a két párhuzamos oldal összege.*`
    }
  }
};
