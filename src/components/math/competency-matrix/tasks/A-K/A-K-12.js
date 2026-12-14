export default {
  id: 'A-K-12',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '3.4',
      title: 'Fagyizó és játszótér a vadasparkban',
      difficulty: 4,
      scenario: 'A vadaspark térképén az Oroszlán (O) az (1; 4), a Zsiráf (Z) az (5; 4) pontban van. A fagyizó pontosan **félúton** van az Oroszlán és a Zsiráf között, a játszótér pedig a fagyizótól **2** egységgel **lefelé** található.',
      question: 'Mi a **játszótér** jelzőszámpárja?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 6,
        points: [
          {
            label: 'O',
            x: 1,
            y: 4,
            color: '#d97706'
          },
          {
            label: 'Z',
            x: 5,
            y: 4,
            color: '#16a34a'
          }
        ]
      },
      options: ['(2; 3)', '(3; 2)', '(3; 4)', '(4; 2)'],
      answer: '(3; 2)',
      keywords: ['jelzőszám', 'felezőpont', 'rács'],
      solution: `Haladjunk két lépésben!

- Az O(1; 4) és Z(5; 4) ugyanabban a magasságban (4) van. Az 1 és az 5 között pontosan félúton a **3** áll, ezért a fagyizó helye **(3; 4)**.
- A játszótér innen **2 egységgel lefelé** van, tehát a második jelzőszám 2-vel csökken: 4 − 2 = 2.

A játszótér helye: **(3; 2)**.

*Vigyázz: a (3; 4) még a fagyizó, a (2; 3)-nál pedig felcserélődtek a jelzőszámok!*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'Kiállítás — tárlók elrendezése',
      difficulty: 6,
      scenario: `Egy kiállítás térképén négy tárló van:

- **T₁(1; 2)**, **T₂(5; 2)**, **T₃(5; 6)**, **T₄(1; 6)**.

A szervezők egy új tárlót (T₅) szeretnének elhelyezni, amely **a már kijelölt téglalap középpontjában** áll.`,
      question: 'Milyen koordinátájú T₅?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 7,
        yMin: 0,
        yMax: 7,
        points: [
          {
            label: 'T₁',
            x: 1,
            y: 2
          },
          {
            label: 'T₂',
            x: 5,
            y: 2
          },
          {
            label: 'T₃',
            x: 5,
            y: 6
          },
          {
            label: 'T₄',
            x: 1,
            y: 6
          }
        ]
      },
      options: ['(2; 4)', '(3; 4)', '(3; 3)', '(4; 4)'],
      answer: '(3; 4)',
      keywords: ['koordináta', 'középpont', 'téglalap'],
      solution: `A téglalap **középpontja** az átlók metszéspontja, amely az $x$ és $y$ koordináták **átlaga**.

- $x$-átlag: $\\dfrac{1 + 5}{2} = 3$.
- $y$-átlag: $\\dfrac{2 + 6}{2} = 4$.

**T₅ = (3; 4).**`
    },
    8: {
      contentSub: '3.3.2',
      thinkingSub: '3.1',
      title: 'Biztonsági kamera a múzeumudvaron',
      difficulty: 6,
      scenario: 'Egy múzeum udvarán a $K(1; 1)$ pontban elhelyezett biztonsági kamera minden irányba lát, kivéve azokat a területeket, amelyeket az $F_1(3; 2)$ és $F_2(3; 4)$ pontok között húzódó tömör kőfal kitakar. Az udvaron négy szobor áll: $S_1(5; 2)$, $S_2(5; 4)$, $S_3(7; 5)$ és $S_4(5; 6)$.',
      question: 'Melyik szobrot **LÁTJA** a kamera?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 7,
        points: [
          {
            label: 'K',
            x: 1,
            y: 1,
            color: '#2563eb'
          },
          {
            label: 'S₁',
            x: 5,
            y: 2,
            color: '#ef4444'
          },
          {
            label: 'S₂',
            x: 5,
            y: 4,
            color: '#ef4444'
          },
          {
            label: 'S₃',
            x: 7,
            y: 5,
            color: '#ef4444'
          },
          {
            label: 'S₄',
            x: 5,
            y: 6,
            color: '#ef4444'
          }
        ],
        lines: [
          {
            x1: 3,
            y1: 2,
            x2: 3,
            y2: 4,
            color: '#0f172a'
          }
        ]
      },
      options: ['S₁(5; 2)', 'S₂(5; 4)', 'S₃(7; 5)', 'S₄(5; 6)'],
      answer: 'S₁(5; 2)',
      keywords: ['látószög', 'takarás', 'koordináta-rendszer'],
      solution: `Húzzuk meg a $K(1; 1)$-ből a fal két végpontján áthaladó határsugarakat!

- **Alsó határsugár** ($K \\to F_1$): $\\Delta x = 2$-re $\\Delta y = 1$, tehát $x = 5$-nél $y = 1 + 2 = 3$, $x = 7$-nél $y = 1 + 3 = 4$.
- **Felső határsugár** ($K \\to F_2$): $\\Delta x = 2$-re $\\Delta y = 3$, tehát $x = 5$-nél $y = 1 + 6 = 7$, $x = 7$-nél $y = 1 + 9 = 10$.

A fal $x > 3$-ra a két határsugár közötti sávot takarja ki:
- $S_1(5; 2)$: $y = 2 < 3$ → az alsó határsugár **alatt** van, tehát **LÁTHATÓ**!
- $S_2(5; 4)$ és $S_4(5; 6)$: $3 \\le y \\le 7$ → takarásban vannak.
- $S_3(7; 5)$: $4 \\le 5 \\le 10$ → takarásban van.

*Sokan csak a fal $y \\in [2; 4]$ sávját nézik párhuzamosan, pedig a kamera pontszerű forrás, így az árnyék tölcsérszerűen kiszélesedik.*`
    }
  }
};
