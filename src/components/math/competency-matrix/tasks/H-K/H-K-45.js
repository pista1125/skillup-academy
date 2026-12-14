export default {
  id: 'H-K-45',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Gyűjtés gördeszkára',
      difficulty: 5,
      scenario: 'Peti gördeszkára gyűjt, amely **7 000 Ft-ba** kerül. A perselyében már van **2 500 Ft**, és minden hét végén **750 Ft** zsebpénzt tesz hozzá. Nyitott mondattal: **2 500 + □ · 750 = 7 000**.',
      question: 'Hány hét múlva gyűlik össze pontosan a gördeszka ára?',
      visual: {
        type: 'table',
        caption: 'Peti megtakarítási terve',
        headers: ['Kezdeti pénz', 'Heti zsebpénz', 'Gördeszka ára'],
        rows: [
          ['2 500 Ft', '750 Ft / hét', '7 000 Ft']
        ]
      },
      options: ['5 hét múlva', '6 hét múlva', '7 hét múlva', '8 hét múlva'],
      answer: '6 hét múlva',
      keywords: ['nyitott mondat', 'megtakarítás', 'osztás'],
      solution: `1. Számoljuk ki, mennyi pénz hiányzik még:
   7 000 − 2 500 = **4 500 Ft**.

2. Nézzük meg, hány hét alatt gyűlik össze 4 500 Ft heti 750 Ft-tal:
   - 2 hét: 1 500 Ft
   - 4 hét: 3 000 Ft
   - 6 hét: **4 500 Ft** (vagyis 4 500 : 750 = **6 hét**).

*Vigyázz: ne a teljes 7 000 Ft-ot oszd el 750-nel — a már meglévő 2 500 Ft-ot először vond le!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Kamatos kamat — 3 év',
      difficulty: 7,
      scenario: 'A bank évi **5%** kamatos kamatot fizet. Egy betét **3 év alatt 23 152 Ft** értékűre nő.',
      question: 'Mekkora volt az **eredeti betét**? (kerekíts egészre)',
      visual: {
        type: 'formula',
        formula: 'T_n = T_0 · (1 + p)^n',
        variables: [
          {
            name: 'T_3',
            desc: '23 152 Ft'
          },
          {
            name: 'p',
            desc: '0,05'
          },
          {
            name: 'n',
            desc: '3'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['18 000', '19 000', '20 000', '21 000'],
      answer: '20 000',
      keywords: ['kamatos kamat', 'egyenlet'],
      solution: '$T_0 = 23\\,152 \\div 1{,}05^3 = 23\\,152 \\div 1{,}157625 \\approx \\mathbf{20\\,000}$ Ft.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '3.2',
      title: 'Kamatos kamat vagy magasabb egyszerű kamat?',
      difficulty: 6,
      scenario: 'Anna **200 000 Ft-ot** helyez el bankban **2 évre**, évi **10%-os kamatos kamattal** (a kamat az 1. év végén hozzáadódik a tőkéhez). Bence ugyanennyi pénzt **2 évre** évi **10,2%-os egyszerű kamattal** (nem tőkésedő kamattal) köt le.',
      question: 'Kinek lesz több pénze a 2 év végén, és pontosan mennyivel?',
      visual: {
        type: 'formula',
        formula: 'Kamatos: T · (1 + p/100)²   |   Egyszerű: T · (1 + 2 · p/100)',
        variables: [
          {
            name: 'T',
            desc: 'kezdőtőke (200 000 Ft)'
          },
          {
            name: 'p',
            desc: 'éves kamatláb (10% ill. 10,2%)'
          }
        ]
      },
      options: [
        'Bencének 800 Ft-tal több',
        'Pontosan ugyanannyi pénzük lesz',
        'Annának 1 200 Ft-tal több',
        'Annának 2 000 Ft-tal több'
      ],
      answer: 'Annának 1 200 Ft-tal több',
      keywords: ['kamatos kamat', 'egyszerű kamat', 'százalékszámítás'],
      solution: `**1. Anna megtakarítása (2 év, 10% kamatos kamat):**
$$200\\,000 \\cdot 1{,}1^2 = 200\\,000 \\cdot 1{,}21 = 242\\,000\\text{ Ft}.$$

**2. Bence megtakarítása (2 év, 10,2% egyszerű kamat):**
Évente $200\\,000 \\cdot 0{,}102 = 20\\,400$ Ft kamatot kap, 2 év alatt $40\\,800$ Ft-ot:
$$200\\,000 + 40\\,800 = 240\\,800\\text{ Ft}.$$

**3. Összehasonlítás:**
$$242\\,000 - 240\\,800 = \\mathbf{1\\,200\\text{ Ft}}$$
előnye van **Annának**!

*A „Bencének 800 Ft-tal több” akkor jönne ki, ha Anna kamatát is tévesen egyszerű kamatként számolnánk ($240\\,000$ Ft).*`
    }
  }
};
