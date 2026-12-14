export default {
  id: 'A-T-24',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '1.6',
      title: 'Építmény kis kockákból',
      difficulty: 4,
      scenario: 'Gergő egyforma kis kockákból épített egy lépcsőzetes tornyot. A kockák szorosan egymáson állnak, nincs alattuk üres hely.',
      question: 'Hány kis kockából áll az építmény **összesen**?',
      visual: {
        type: 'cubeStack',
        heights: [
          [3, 2, 1],
          [1, 1, 0]
        ],
        front: true
      },
      options: ['6 db', '7 db', '8 db', '9 db'],
      answer: '8 db',
      keywords: ['kockaépítmény', 'térbeli tájékozódás', 'számlálás'],
      solution: `Számoljuk meg az oszlopok magasságát soronként:
- hátsó sor (balról jobbra): 3 + 2 + 1 = **6 db**
- elülső sor (balról jobbra): 1 + 1 = **2 db**

Összesen 6 + 2 = **8 db** kis kockából áll az építmény.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Szabályos háromszög szöge',
      difficulty: 1,
      scenario: 'Egy **szabályos (egyenlő oldalú) háromszög** minden szöge egyenlő.',
      question: 'Mekkora egy **belső szöge**?',
      visual: {
        type: 'triangle',
        type2: 'equilateral',
        base: 6,
        side: 6,
        unit: 'cm'
      },
      options: ['30°', '45°', '60°', '90°'],
      answer: '60°',
      keywords: ['szög', 'szabályos háromszög'],
      solution: 'A háromszög belső szögeinek összege $180°$. Szabályos esetben mindegyik szög $\\dfrac{180°}{3} = \\mathbf{60°}$.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Szimmetrikus trapéz szögei',
      difficulty: 2,
      scenario: 'Egy szimmetrikus (egyenlő szárú) trapéz egyik hegyesszöge **65°**.',
      question: 'Mekkora a szárán fekvő másik (tompa) szöge?',
      visual: {
        type: 'figure',
        width: 9,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.8],
              [8, 0.8],
              [6.4, 4.2],
              [2.6, 4.2]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [2.05, 1.3],
            text: '65°',
            color: '#b91c1c'
          },
          {
            kind: 'text',
            at: [3.15, 3.65],
            text: '?',
            color: '#1e40af'
          }
        ]
      },
      options: ['65°', '105°', '115°', '125°'],
      answer: '115°',
      keywords: ['trapéz', 'belső szögek', 'párhuzamos oldalak'],
      solution: `Minden trapézban az **egy szárán fekvő két szög összege $180^\\circ$** (mert a két alap párhuzamos).

Ezért a keresett tompaszög:
$180^\\circ - 65^\\circ = \\mathbf{115^\\circ}$.`
    }
  }
};
