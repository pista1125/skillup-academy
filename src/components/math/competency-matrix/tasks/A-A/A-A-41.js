export default {
  id: 'A-A-41',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Kis és nagy szőnyeg',
      difficulty: 5,
      scenario: 'A kis szőnyeg **2 m** széles és **3 m** hosszú. A nagy szőnyeg minden oldala **kétszer** olyan hosszú.',
      question: 'Hányszor akkora a nagy szőnyeg **területe**, mint a kicsié?',
      visual: {
        type: 'figure',
        width: 11,
        height: 7,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [3, 0],
              [3, 2],
              [0, 2]
            ],
            fill: '#fbcfe8',
            label: 'kicsi'
          },
          {
            kind: 'polygon',
            points: [
              [4, 0],
              [10, 0],
              [10, 4],
              [4, 4]
            ],
            fill: '#c7d2fe',
            label: 'nagy'
          }
        ]
      },
      options: ['2-szer', '3-szor', '4-szer', '6-szor'],
      answer: '4-szer',
      keywords: ['terület', 'nagyítás', 'összehasonlítás'],
      solution: `- kis szőnyeg: 2 · 3 = **6 m²**
- nagy szőnyeg: 4 · 6 = **24 m²**

24 : 6 = **4**, vagyis a nagy szőnyeg területe **4-szer** akkora.

A rácson is látszik: a nagy szőnyegbe pontosan 4 kis szőnyeg fér.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Terület — arány',
      difficulty: 4,
      scenario: 'Egy négyzet oldala **6 cm**, egy másik oldala **3 cm**.',
      question: 'Hányszorosa a nagy terület a kicsinek?',
      visual: {
        type: 'comparison',
        a: 6,
        b: 3,
        unit: 'cm'
      },
      options: ['2', '3', '4', '6'],
      answer: '4',
      keywords: ['terület', 'arány'],
      solution: '$T_1 = 36$, $T_2 = 9$. $\\dfrac{36}{9} = \\mathbf{4}$.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Alaprajz méretaránnyal',
      difficulty: 6,
      scenario: 'Egy lakás alaprajza **1 : 50** méretarányú. A rajzon a kamra területe **6 cm²**.',
      question: 'Mekkora a kamra valódi területe?',
      options: ['300 cm²', '1,5 m²', '3 m²', '15 m²'],
      answer: '1,5 m²',
      keywords: ['méretarány', 'hasonlóság', 'terület'],
      solution: `A hosszúságok 50-szeresek, ezért a terület $50 \\cdot 50 = 2500$-szoros.

$6 \\cdot 2500 = 15\\,000$ cm² $= \\mathbf{1{,}5}$ m² (mert $1$ m² $= 10\\,000$ cm²).

*A 300 cm² a gyakori hiba: csak 50-nel szoroztunk.*`
    }
  }
};
