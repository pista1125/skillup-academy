export default {
  id: 'H-K-37',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.6',
      title: 'Kézfogások a sakkcsoportban',
      difficulty: 7,
      scenario: 'Egy **6 fős** sakkcsoportban a verseny előtt minden gyerek **mindenki mással** pontosan egyszer kezet fog.',
      question: 'Hány kézfogás történik összesen?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        shapes: [
          {
            kind: 'line',
            from: [3, 4.3],
            to: [4.8, 3.3],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3, 4.3],
            to: [4.8, 1.5],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3, 4.3],
            to: [3, 0.6],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3, 4.3],
            to: [1.2, 1.5],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3, 4.3],
            to: [1.2, 3.3],
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [3, 4.3],
            label: '1.',
            color: '#ef4444'
          },
          {
            kind: 'point',
            at: [4.8, 3.3],
            label: '2.',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [4.8, 1.5],
            label: '3.',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [3, 0.6],
            label: '4.',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [1.2, 1.5],
            label: '5.',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [1.2, 3.3],
            label: '6.',
            color: '#1e40af'
          }
        ]
      },
      options: ['12 kézfogás', '15 kézfogás', '24 kézfogás', '30 kézfogás'],
      answer: '15 kézfogás',
      keywords: ['kézfogás', 'sorozat összege', 'párosítás'],
      solution: `Számoljuk össze, hány **új** kézfogása van sorban mindegyik gyereknek:

- Az 1. gyerek **5** másikkal fog kezet.
- A 2. gyereknek **4** új kézfogása marad (az 1.-vel már fogott).
- A 3. gyereknek **3** új, a 4.-nek **2** új, az 5.-nek **1** új, a 6.-nak már 0 új kézfogása van.

Összesen: 5 + 4 + 3 + 2 + 1 = **15 kézfogás**.

*Vigyázz: ha 6 · 5 = 30-at számolsz, minden kézfogást kétszer számoltál meg (mindkét gyerek felől)!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Új osztály — barátkozás',
      difficulty: 7,
      scenario: 'Egy **25 fős** osztályban minden tanuló kezet ráz **mindenkivel** egyszer.',
      question: 'Összesen hány **kézfogás** történik?',
      visual: {
        type: 'formula',
        formula: 'K = n · (n−1) / 2',
        variables: [
          {
            name: 'n',
            desc: '25'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['250', '275', '300', '325'],
      answer: '300',
      keywords: ['kombinatorika', 'összeg'],
      solution: '$\\dfrac{25 \\cdot 24}{2} = \\mathbf{300}$ kézfogás.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '3.6',
      title: 'Sakkverseny — új nevezők és többletmeccsek',
      difficulty: 7,
      scenario: 'Egy körmérkőzéses sakkversenyen minden résztvevő pontosan egyszer játszik mindenkivel, így $n$ játékos esetén a játszmák száma $J = \\frac{n(n - 1)}{2}$. Az eredeti nevezési listával pontosan **45 játszmát** kellett volna lejátszani, de kezdés előtt még **3 új játékos** jelentkezett.',
      question: 'Hány játszmával kell **többet** lejátszani a 3 új jelentkező miatt?',
      visual: {
        type: 'formula',
        formula: 'J = n · (n − 1) : 2',
        variables: [
          {
            name: 'n',
            desc: 'a versenyzők száma'
          },
          {
            name: 'J',
            desc: 'az összes játszma száma (eredetileg 45)'
          }
        ]
      },
      options: ['30 játszmával', '33 játszmával', '36 játszmával', '78 játszmával'],
      answer: '33 játszmával',
      keywords: ['kombinatorika', 'másodfokú összefüggés', 'sorozat'],
      solution: `**1. Eredeti létszám meghatározása:**
$$\\frac{n(n - 1)}{2} = 45 \\implies n(n - 1) = 90.$$
Két szomszédos pozitív egész szorzata 90, tehát $n = 10$ eredeti játékos volt ($10 \\cdot 9 = 90$).

**2. Új játszmaszám $10 + 3 = 13$ játékossal:**
$$J_{\\text{új}} = \\frac{13 \\cdot 12}{2} = 78\\text{ játszma}.$$

**3. Többletjátszmák száma:**
$$78 - 45 = \\mathbf{33\\text{ játszma}}.$$

*(Ellenőrzés: a 3 új játékos a 10 régivel $3 \\cdot 10 = 30$, egymással pedig $3$ meccset játszik, összesen $33$-at. A 30 ebből az egymás elleni 3 meccset felejti ki, a 78 pedig az új összmennyiség.)*`
    }
  }
};
