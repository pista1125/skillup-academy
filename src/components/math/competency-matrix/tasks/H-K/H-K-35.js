export default {
  id: 'H-K-35',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.1',
      thinkingSub: '3.2',
      title: 'Kerítésoszlopok a kertnél',
      difficulty: 5,
      scenario: 'Egy **36 m** hosszú egyenes kerítés mellé **3 méterenként** oszlopokat állítanak. A kerítés mindkét végére is kerül egy-egy oszlop.',
      question: 'Hány oszlopra van szükség összesen?',
      visual: {
        type: 'figure',
        width: 10,
        height: 3,
        shapes: [
          {
            kind: 'line',
            from: [0.5, 1.2],
            to: [9.5, 1.2],
            color: '#94a3b8',
            width: 2
          },
          {
            kind: 'line',
            from: [1, 0.8],
            to: [1, 2.2],
            color: '#1e40af',
            width: 4
          },
          {
            kind: 'line',
            from: [3, 0.8],
            to: [3, 2.2],
            color: '#1e40af',
            width: 4
          },
          {
            kind: 'line',
            from: [5, 0.8],
            to: [5, 2.2],
            color: '#1e40af',
            width: 4
          },
          {
            kind: 'line',
            from: [9, 0.8],
            to: [9, 2.2],
            color: '#1e40af',
            width: 4
          },
          {
            kind: 'dim',
            from: [1, 2.2],
            to: [3, 2.2],
            text: '3 m',
            offset: 0.4
          },
          {
            kind: 'dim',
            from: [3, 2.2],
            to: [5, 2.2],
            text: '3 m',
            offset: 0.4
          },
          {
            kind: 'text',
            at: [7, 1.7],
            text: '...',
            size: 18
          },
          {
            kind: 'text',
            at: [5, 0.3],
            text: 'Összesen 36 m',
            size: 13
          }
        ]
      },
      options: ['11 oszlop', '12 oszlop', '13 oszlop', '14 oszlop'],
      answer: '13 oszlop',
      keywords: ['oszlopok és közök', 'osztás', 'szabály'],
      solution: `Először számoljuk ki, hány **3 méteres köz** van a 36 méterben:
36 : 3 = **12 köz**.

Mivel a kerítés mindkét végére is kerül oszlop, az oszlopok száma mindig **1-gyel több**, mint a közök száma:
12 + 1 = **13 oszlop**.

*Vigyázz: a 36 : 3 = 12 csak a közök száma — az induló oszlopot is hozzá kell számolni!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Kerítés — oszlopok',
      difficulty: 5,
      scenario: 'Egy **120 m** hosszú kerítéshez kell oszlopokat állítani **3 méterenként**, a két végpontot is beleértve.',
      question: 'Hány **oszlop** kell?',
      visual: {
        type: 'formula',
        formula: 'oszlop = hossz / távolság + 1',
        variables: [
          {
            name: 'hossz',
            desc: '120 m'
          },
          {
            name: 'távolság',
            desc: '3 m'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['39', '40', '41', '42'],
      answer: '41',
      keywords: ['egyenlet', 'számlálás'],
      solution: '$120 \\div 3 + 1 = 40 + 1 = \\mathbf{41}$ oszlop.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '3.2',
      title: 'Sportpálya kerítése és oszlopai',
      difficulty: 7,
      scenario: 'Egy téglalap alakú sportpályát körbekerítenek, de az egyik hosszabb oldalon kihagynak egy **4 m** széles kapunyílást (a kapu két szélén is áll egy-egy oszlop). A kerítés hossza $L = 2a + 2b - 4$, az oszlopok közötti távolság mindenhol pontosan **2 m**. A pálya szélessége $b = 18\\text{ m}$, és összesen **55 darab** oszlopot használtak fel.',
      question: 'Mekkora a sportpálya $a$ hossza?',
      visual: {
        type: 'formula',
        formula: 'L = 2a + 2b − 4   és   N = L : 2 + 1',
        variables: [
          {
            name: 'a, b',
            desc: 'a pálya hossza és szélessége (m)'
          },
          {
            name: 'L',
            desc: 'a kerítés tényleges hossza a kapu nélkül (m)'
          },
          {
            name: 'N',
            desc: 'az oszlopok száma (nyitott töröttvonal: 55 db)'
          }
        ]
      },
      options: ['34 m', '38 m', '39 m', '40 m'],
      answer: '38 m',
      keywords: ['képletátrendezés', 'oszlopköz', 'kerület'],
      solution: `A 4 m-es kapunyílás miatt a kerítés egy **nyitott** töröttvonal, amelynek két végén áll a kapu két oszlopa. Ezért az oszlopok száma 1-gyel több, mint a 2 méteres közök száma:
$$N = \\frac{L}{2} + 1 \\implies 55 = \\frac{L}{2} + 1 \\implies \\frac{L}{2} = 54 \\implies L = 108\\text{ m}.$$

Helyettesítsük be $L = 108$-at és $b = 18$-at a kerítés hosszának képletébe:
$$2a + 2 \\cdot 18 - 4 = 108$$
$$2a + 32 = 108 \\implies 2a = 76 \\implies a = \\mathbf{38\\text{ m}}.$$

*A 39 m akkor jön ki, ha zárt kerítésként $L = 55 \\cdot 2 = 110$-zel számolunk; a 34 m pedig a kapu téves hozzáadásából ($2a + 36 + 4 = 108$).*`
    }
  }
};
