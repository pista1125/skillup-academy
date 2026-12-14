export default {
  id: 'H-A-18',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.3.1',
      thinkingSub: '2.3',
      title: 'Társasjáték pontszáma',
      difficulty: 4,
      scenario: 'Egy társasjátékban minden összegyűjtött csillag **15 pontot**, minden korona pedig **40 pontot** ér. Lili **6 csillagot** és **3 koronát** gyűjtött a játék végére.',
      question: 'Hány pontot ért el Lili összesen?',
      visual: {
        type: 'formula',
        formula: 'Pontszám = 15 · csillag + 40 · korona',
        variables: [
          {
            name: 'csillag',
            desc: '6 db'
          },
          {
            name: 'korona',
            desc: '3 db'
          }
        ]
      },
      options: ['180 pont', '210 pont', '240 pont', '285 pont'],
      answer: '210 pont',
      keywords: ['képlet', 'behelyettesítés', 'műveleti sorrend'],
      solution: `Helyettesítsük be Lili számait a szabályba:

- Csillagok pontja: 15 · 6 = **90 pont**
- Koronák pontja: 40 · 3 = **120 pont**

Összesen: 90 + 120 = **210 pont**.

*Vigyázz: először a két szorzást kell elvégezni, csak utána az összeadást!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Leárazás — 30% kedvezmény',
      difficulty: 4,
      scenario: 'Egy pulóvert **30%-os** kedvezménnyel árulnak, az engedmény összege **1800 Ft**.',
      question: 'Mennyi az **eredeti ár**?',
      visual: {
        type: 'priceTag',
        items: [
          {
            name: 'Kedvezmény',
            price: '30%'
          },
          {
            name: 'Levont összeg',
            price: '1800 Ft'
          },
          {
            name: 'Eredeti ár',
            price: '?'
          }
        ]
      },
      options: ['5000 Ft', '6000 Ft', '7200 Ft', '9000 Ft'],
      answer: '6000 Ft',
      keywords: ['százalékalap', 'leárazás'],
      solution: '$30\\% = 1800$ → $1\\% = 60$. $100\\% = \\mathbf{6000}$ Ft.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '2.4',
      title: 'Fahrenheit és Celsius — téli fagy',
      difficulty: 6,
      scenario: 'A hőmérséklet Fahrenheit- ($F$) és Celsius-fok ($C$) közötti átváltását az $F = 1{,}8 \\cdot C + 32$ képlet adja meg. Egy kanadai meteorológiai állomáson télen **−4 °F**-ot mértek.',
      question: 'Hány Celsius-foknak felel meg a **−4 °F**?',
      visual: {
        type: 'formula',
        formula: 'F = 1,8 · C + 32',
        variables: [
          {
            name: 'F',
            desc: 'hőmérséklet Fahrenheit-fokban (−4 °F)'
          },
          {
            name: 'C',
            desc: 'hőmérséklet Celsius-fokban'
          }
        ]
      },
      options: ['−20 °C', '−15,6 °C', '15,6 °C', '−36 °C'],
      answer: '−20 °C',
      keywords: ['képlet átrendezése', 'negatív számok', 'egyenlet'],
      solution: `Helyettesítsük be az $F = -4$ értéket és rendezzük $C$-re:
$$-4 = 1{,}8 \\cdot C + 32$$
$$-4 - 32 = 1{,}8 \\cdot C$$
$$-36 = 1{,}8 \\cdot C \\implies C = \\frac{-36}{1{,}8} = \\mathbf{-20}\\,^\\circ\\text{C}.$$

*A −15,6 °C akkor jön ki, ha a 32-ből kivonjuk a 4-et ($28 : 1{,}8$) ahelyett, hogy $-4 - 32 = -36$-ot számolnánk.*`
    }
  }
};
