export default {
  id: 'A-K-20',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Kert ferde kerítéssel',
      difficulty: 6,
      scenario: 'A négyzethálón egy telek alaprajza látható. Egy kis négyzet a valóságban **1 m²**.',
      question: 'Mekkora a telek **területe**?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [5, 4],
              [1, 4]
            ],
            fill: '#bbf7d0',
            stroke: '#166534'
          }
        ]
      },
      options: ['14 m²', '15 m²', '16 m²', '18 m²'],
      answer: '15 m²',
      keywords: ['terület', 'átdarabolás', 'háromszög'],
      solution: `Vágjuk ketté a telket egy függőleges vonallal egy téglalapra és egy derékszögű háromszögre!

- **Bal oldali téglalap:** 4 négyzet széles, 3 sor magas → 4 · 3 = **12 m²**.
- **Jobb oldali háromszög:** pontosan a fele egy 2 × 3-as téglalapnak. A 2 · 3 = 6 négyzet fele: 6 : 2 = **3 m²**.

Összesen: 12 + 3 = **15 m²**.

*Vigyázz: ha a jobb oldali 2 × 3-as téglalapot nem felezed el, 18 m²-t kapsz!*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.3',
      title: 'Kert — téglalap + háromszög',
      difficulty: 6,
      scenario: 'Egy kert alakja egy **8 m × 5 m**-es téglalap és hozzá ragasztott **8 m** alapú, **3 m** magas háromszög.',
      question: 'Mekkora a kert **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 8,
        heightM: 5,
        label: 'alap',
        fill: '#c9e8b0',
        unit: 'm'
      },
      answer: '52 m²',
      keywords: ['összetett terület', 'átdarabolás'],
      solution: `$T_{tégl} = 8 \\cdot 5 = 40$ m².

$T_{hsz} = \\dfrac{8 \\cdot 3}{2} = 12$ m².

$T = 40 + 12 = \\mathbf{52}$ m².`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Trapéz alakú telek kerítése',
      difficulty: 5,
      scenario: 'Egy derékszögű trapéz alakú telek két párhuzamos oldala **26 m** és **18 m**, a hozzájuk merőleges oldal pedig **15 m**. A telek teljes kerületét kerítéssel kerítik be, kivéve egy **4 m** széles kapunyílást. A kerítés ára **8500 Ft/m**.',
      question: 'Mennyibe kerül a kerítés?',
      visual: {
        type: 'figure',
        width: 11,
        height: 6.4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.2, 1],
              [9.8, 1],
              [7.2, 5.4],
              [1.2, 5.4]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'line',
            from: [7.2, 5.4],
            to: [7.2, 1],
            color: '#475569',
            dashed: true,
            width: 1.5
          },
          {
            kind: 'rightAngle',
            at: [1.2, 1],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'rightAngle',
            at: [1.2, 5.4],
            d1: [1, 0],
            d2: [0, -1]
          },
          {
            kind: 'dim',
            from: [1.2, 1],
            to: [9.8, 1],
            text: '26 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [1.2, 5.4],
            to: [7.2, 5.4],
            text: '18 m',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [1.2, 1],
            to: [1.2, 5.4],
            text: '15 m',
            offset: 0.6
          },
          {
            kind: 'dim',
            from: [7.2, 5.4],
            to: [9.8, 1],
            text: '?',
            offset: 0.45
          }
        ]
      },
      options: ['595 000 Ft', '612 000 Ft', '646 000 Ft', '663 000 Ft'],
      answer: '612 000 Ft',
      keywords: ['derékszögű trapéz', 'Pitagorasz-tétel', 'kerület'],
      solution: `**A ferde oldal hossza:**
A szaggatott magasság levág egy derékszögű háromszöget, amelynek befogói $26 - 18 = 8\\text{ m}$ és $15\\text{ m}$:
$c = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17\\text{ m}$.

**Kerület:** $K = 26 + 18 + 15 + 17 = 76\\text{ m}$.

**Kerítés hossza (kapu nélkül):** $76 - 4 = 72\\text{ m}$.

**Ár:** $72 \\cdot 8500 = \\mathbf{612\\,000\\text{ Ft}}$.

*A 646 000 Ft nem vonja le a 4 m-es kaput; az 595 000 Ft a ferde oldalt is 15 m-nek veszi; a 663 000 Ft pedig $8 + 15 = 23\\text{ m}$-t számol ferde oldalnak.*`
    }
  }
};
