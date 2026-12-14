export default {
  id: 'A-K-44',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'A téglalap hiányzó csúcsa',
      difficulty: 5,
      scenario: 'A négyzethálón egy téglalap három csúcsát jelöltük be: **A(1; 2)**, **B(6; 2)** és **C(6; 5)**. (Az első szám a jobbra, a második a felfelé lépések száma.)',
      question: 'Mi a téglalap negyedik csúcsának (**D**) jelzőszáma?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 7,
        yMin: 0,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: 1,
            y: 2
          },
          {
            label: 'B',
            x: 6,
            y: 2
          },
          {
            label: 'C',
            x: 6,
            y: 5
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 2,
            x2: 6,
            y2: 2,
            color: '#2563eb'
          },
          {
            x1: 6,
            y1: 2,
            x2: 6,
            y2: 5,
            color: '#2563eb'
          }
        ]
      },
      options: ['(1; 5)', '(5; 1)', '(2; 5)', '(1; 6)'],
      answer: '(1; 5)',
      keywords: ['helymeghatározás', 'jelzőszám', 'téglalap'],
      solution: `A D csúcsnak pontosan az **A** pont fölött és a **C** ponttal egy magasságban kell lennie!

- Az A pont az **1.** oszlopban van → a D első jelzőszáma **1**.
- A C pont az **5.** sorban van → a D második jelzőszáma **5**.

A negyedik csúcs jelzőszáma tehát **(1; 5)**.

*Vigyázz: az (5; 1) pontnál felcserélődött a két jelzőszám!*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'A negyedik csúcs',
      difficulty: 7,
      scenario: 'Egy **paralelogramma** három csúcsa $A(0;0)$, $B(5;0)$, $C(7;3)$. A negyedik csúcs $D$.',
      question: 'Mik a $D$ csúcs koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 8,
        yMin: -1,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 0,
            y: 0
          },
          {
            label: 'B',
            x: 5,
            y: 0
          },
          {
            label: 'C',
            x: 7,
            y: 3
          }
        ]
      },
      answer: '(2; 3)',
      keywords: ['paralelogramma', 'koordináta'],
      solution: `A paralelogrammában $\\overrightarrow{AB} = \\overrightarrow{DC}$.

$\\overrightarrow{AB} = (5;0)$. Ezért $D = C - (5;0) = (7-5; 3-0) = (\\mathbf{2;3})$.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '3.2',
      title: 'Téglalap kétlépéses transzformációja',
      difficulty: 6,
      scenario: 'Az $ABCD$ téglalap csúcsai: $A(1; 2)$, $B(5; 2)$, $C(5; 4)$, $D(1; 4)$. A téglalapot először **tükrözzük az $y$ tengelyre**, majd a kapott képet **eltoljuk a $(+3; -5)$ vektorral**.',
      question: 'Mik lesznek a végső $C\'\'$ csúcs koordinátái, és melyik síknegyedbe esik?',
      visual: {
        type: 'coordinateGrid',
        xMin: -6,
        xMax: 6,
        yMin: -4,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 1,
            y: 2
          },
          {
            label: 'B',
            x: 5,
            y: 2
          },
          {
            label: 'C',
            x: 5,
            y: 4,
            color: '#16a34a'
          },
          {
            label: 'D',
            x: 1,
            y: 4
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 2,
            x2: 5,
            y2: 2
          },
          {
            x1: 5,
            y1: 2,
            x2: 5,
            y2: 4
          },
          {
            x1: 5,
            y1: 4,
            x2: 1,
            y2: 4
          },
          {
            x1: 1,
            y1: 4,
            x2: 1,
            y2: 2
          }
        ]
      },
      options: [
        '(−2; −1), III. síknegyed',
        '(−8; −1), III. síknegyed',
        '(8; −9), IV. síknegyed',
        '(−2; 9), II. síknegyed'
      ],
      answer: '(−2; −1), III. síknegyed',
      keywords: ['tükrözés', 'eltolás', 'síknegyed', 'transzformációk sorrendje'],
      solution: `Végezzük el a két transzformációt a megadott **sorrendben** a $C(5; 4)$ ponton:

1. **Tükrözés az $y$ tengelyre** (az $x$ koordináta előjele vált):
   $C(5; 4) \\to C'(-5; 4)$.
2. **Eltolás a $(+3; -5)$ vektorral:**
   $C'' = (-5 + 3;\\ 4 - 5) = \\mathbf{(-2; -1)}$.

Mivel mindkét koordináta negatív ($x < 0$ és $y < 0$), a pont a **III. síknegyedbe** esik.

*A $(-8; -1)$ akkor jön ki, ha felcseréljük a két lépés sorrendjét; a $(8; -9)$ pedig $x$ tengelyre való tükrözés eredménye.*`
    }
  }
};
