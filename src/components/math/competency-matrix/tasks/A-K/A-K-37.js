export default {
  id: 'A-K-37',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.2',
      thinkingSub: '3.2',
      title: 'Hiányzó kockák a téglatesthez',
      difficulty: 6,
      scenario: 'Boti **1 cm élű** kis kockákból rakta össze az ábrán látható építményt. Ki szeretné egészíteni egy teljes, tömör **3 × 2 × 2**-es téglatestté (3 kocka széles, 2 kocka mély, 2 kocka magas).',
      question: '**Legalább hány** új kis kockát kell még hozzátennie?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 2, 1],
          [1, 1, 0]
        ],
        front: true
      },
      options: ['4', '5', '6', '7'],
      answer: '5',
      keywords: ['kockaépítmény', 'befoglaló test', 'kiegészítés'],
      solution: `Számoljuk meg, hány kocka kell összesen, és hány van már meg!

- A teljes **3 × 2 × 2**-es téglatesthez 3 · 2 · 2 = **12 kocka** kell.
- Ami már megvan oszloponként:
  - hátsó sor: 2 + 2 + 1 = 5 kocka
  - első sor: 1 + 1 + 0 = 2 kocka
  - együtt: 5 + 2 = **7 kocka**.

Hiányzik még: 12 − 7 = **5 kocka**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.3',
      title: 'Tó területének pontos becslése',
      difficulty: 6,
      scenario: 'Egy térképen tó látható rácshálózaton. A rajzon **9 teljes** négyzet van a tó belsejében, és **12 olyan** négyzet, amelyen a tó partvonala átmegy. Egy rácsnégyzet $1 \\text{ m}^2$.',
      question: 'A **belső négyzetek + félbe számolt peremnégyzetek** szabállyal mekkora a tó területe?',
      visual: {
        type: 'grid',
        w: 8,
        h: 8,
        shadedCells: [
          [2, 2],
          [3, 2],
          [4, 2],
          [1, 3],
          [2, 3],
          [3, 3],
          [4, 3],
          [5, 3],
          [1, 4],
          [2, 4],
          [3, 4],
          [4, 4],
          [5, 4],
          [6, 4],
          [2, 5],
          [3, 5],
          [4, 5],
          [5, 5],
          [3, 6],
          [4, 6],
          [5, 6]
        ]
      },
      options: ['12 m²', '15 m²', '18 m²', '21 m²'],
      answer: '15 m²',
      keywords: ['terület', 'becslés', 'rács'],
      solution: `**Becslési szabály:** belső négyzetek teljesen számítanak, a peremnégyzetek fele.

- **Teljes négyzetek:** $9 \\cdot 1 = 9$ m²
- **Peremnégyzetek:** $12 \\cdot 0{,}5 = 6$ m²

**Becsült terület:** $9 + 6 = \\mathbf{15}$ m².`
    },
    8: {
      contentSub: '3.3.2',
      thinkingSub: '3.1',
      title: 'Biztonsági kamera holttere',
      difficulty: 5,
      scenario: 'Egy raktárudvar alaprajzán a $K(0; 0)$ sarokban egy biztonsági kamera működik. A kamera látóterét egy egyenes fal takarja ki, amely a $(2; 4)$ és $(6; 4)$ pontok között húzódik. Négy raklap helyét jelöltük be: $P(3; 7)$, $Q(5; 6)$, $R(8; 5)$ és $S(3; 3)$.',
      question: 'Melyik raklapot **nem látja** a kamera (melyik van a fal takarásában)?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 9,
        yMin: 0,
        yMax: 8,
        points: [
          {
            label: 'K',
            x: 0,
            y: 0,
            color: '#0f172a'
          },
          {
            label: 'P',
            x: 3,
            y: 7,
            color: '#2563eb'
          },
          {
            label: 'Q',
            x: 5,
            y: 6,
            color: '#2563eb'
          },
          {
            label: 'R',
            x: 8,
            y: 5,
            color: '#2563eb'
          },
          {
            label: 'S',
            x: 3,
            y: 3,
            color: '#2563eb'
          }
        ],
        lines: [
          {
            x1: 2,
            y1: 4,
            x2: 6,
            y2: 4,
            color: '#b91c1c'
          }
        ]
      },
      options: ['P(3; 7)', 'Q(5; 6)', 'R(8; 5)', 'S(3; 3)'],
      answer: 'Q(5; 6)',
      keywords: ['látószög', 'takarás', 'koordináta-rendszer'],
      solution: `Húzzunk két határsugarat a $K(0; 0)$ kamerából a fal két széléhez:

- **Bal határsugár** a $(2; 4)$ ponton át: meredeksége $4 : 2 = 2$, egyenlete $y = 2x$.
- **Jobb határsugár** a $(6; 4)$ ponton át: meredeksége $4 : 6 = \\frac{2}{3}$, egyenlete $y = \\frac{2}{3}x$.

Egy pont akkor van takarásban, ha a fal **mögött** van ($y > 4$), ÉS a két sugár közé esik ($\\frac{2}{3}x < y < 2x$):

- $S(3; 3)$: $y = 3 < 4$, tehát a fal **előtt** áll → látható.
- $P(3; 7)$: $7 > 2 \\cdot 3 = 6$ → a bal sugártól balra van → látható.
- $R(8; 5)$: $5 < \\frac{2}{3} \\cdot 8 \\approx 5{,}33$ → a jobb sugártól jobbra van → látható.
- **$Q(5; 6)$:** $y = 6 > 4$, és $\\frac{10}{3} \\approx 3{,}33 < 6 < 10$ → **takarásban van**!

*Az $S(3; 3)$ a legtipikusabb csapda: irányban a két sugár között van, de a fal előtt helyezkedik el.*`
    }
  }
};
