export default {
  id: 'A-K-05',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'Halastó és a stég',
      difficulty: 5,
      scenario: 'A rácsos térképen egy téglalap alakú halastó három sarkát jelöltük be: A(1; 2), B(5; 2) és C(5; 5). (Az első szám a jobbra, a második a felfelé lépések száma.) A horgászstég a hiányzó **D** saroktól **2** egységgel jobbra és **1** egységgel lefelé van.',
      question: 'Mi a **horgászstég** jelzőszámpárja?',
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
            x: 5,
            y: 2
          },
          {
            label: 'C',
            x: 5,
            y: 5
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
            y2: 5
          }
        ]
      },
      options: ['(1; 5)', '(3; 4)', '(3; 6)', '(4; 3)'],
      answer: '(3; 4)',
      keywords: ['jelzőszám', 'téglalap', 'tájékozódás'],
      solution: `Először keressük meg a téglalap negyedik sarkát (D)!

- D pontosan A fölött van (első száma 1), és pontosan C magasságában (második száma 5): **D(1; 5)**.
- Innen lépjünk a stéghez: **2-vel jobbra** (1 + 2 = 3) és **1-gyel lefelé** (5 − 1 = 4).

A horgászstég helye: **(3; 4)**.

*Vigyázz: az (1; 5) még csak a D sarok, a (4; 3)-nál pedig felcserélődött a két szám!*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'Hajózási útvonal',
      difficulty: 6,
      scenario: 'Egy hajó az **A(−3; −2)** pontból indul és a **B(4; 3)** pontban kiköt. Az útvonal **két egyenes** szakaszból áll: először csak **kelet** felé halad, majd csak **észak** felé.',
      question: 'Milyen koordinátájú a **fordulópont**, és mennyit kellett összesen haladnia (rácsegységben)?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: -3,
            y: -2
          },
          {
            label: 'F',
            x: 4,
            y: -2
          },
          {
            label: 'B',
            x: 4,
            y: 3
          }
        ]
      },
      answer: 'F(4; −2); összesen 12 egység',
      keywords: ['koordináta', 'útvonal', 'hajózás'],
      solution: `**Lépések:**

1. Először keletre: $y$ változatlan $(-2)$, $x$ eléri $B$ értékét: $4$. → **F(4; −2)**.
2. Kelet felé út: $4 - (-3) = 7$ egység.
3. Észak felé út: $3 - (-2) = 5$ egység.
4. Összesen: $7 + 5 = \\mathbf{12}$ rácsegység.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '3.2',
      title: 'Drónbázis és félúti jeladó',
      difficulty: 5,
      scenario: 'Egy térképi koordináta-rendszerben **1 egység = 100 m**. Egy drón az $A(-4; -1)$ bázisról egyenes vonalban a $B(8; 4)$ átjátszóállomásra repül. Pontosan az $AB$ szakasz **felezőpontjában** egy jeladót telepítenek.',
      question: 'Mik a jeladó koordinátái, és milyen messze van a jeladó az $A$ bázistól?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 9,
        yMin: -2,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: -4,
            y: -1,
            color: '#2563eb'
          },
          {
            label: 'B',
            x: 8,
            y: 4,
            color: '#ef4444'
          }
        ],
        lines: [
          {
            x1: -4,
            y1: -1,
            x2: 8,
            y2: 4,
            color: '#2563eb',
            dashed: true
          }
        ]
      },
      options: [
        '(2; 1,5), távolság 650 m',
        '(2; 1,5), távolság 1300 m',
        '(6; 2,5), távolság 650 m',
        '(2; 2,5), távolság 850 m'
      ],
      answer: '(2; 1,5), távolság 650 m',
      keywords: ['felezőpont', 'Pitagorasz-tétel', 'koordináta-rendszer'],
      solution: `**Felezőpont koordinátái:**
$F = \\left(\\dfrac{-4 + 8}{2};\\ \\dfrac{-1 + 4}{2}\\right) = (2;\\ 1{,}5)$.

**$AB$ távolsága** (Pitagorasz-tétel):
$\\Delta x = 8 - (-4) = 12$, $\\Delta y = 4 - (-1) = 5$.
$AB = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$ egység $= 1300\\text{ m}$.

**A jeladó távolsága $A$-tól:** $1300 : 2 = \\mathbf{650\\text{ m}}$.

*Az 1300 m a teljes $AB$ szakasz hossza; a (6; 2,5) pedig a különbségek fele a koordináták átlaga helyett.*`
    }
  }
};
