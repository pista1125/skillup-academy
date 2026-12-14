export default {
  id: 'A-K-24',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.6',
      title: 'Kivágott sarok — hogyan változik a kerület?',
      difficulty: 7,
      scenario: 'Egy **6 cm × 4 cm**-es téglalap alakú kartonlap jobb felső sarkából kivágtunk egy **2 cm × 2 cm**-es négyzetet (a szaggatott rész).',
      question: 'Hogyan változott a kartonlap **kerülete** a kivágás után?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [7, 3],
              [5, 3],
              [5, 5],
              [1, 5]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [5, 3],
              [7, 3],
              [7, 5],
              [5, 5]
            ],
            fill: 'none',
            stroke: '#64748b',
            dashed: true
          }
        ]
      },
      options: ['4 cm-rel kisebb lett', '2 cm-rel kisebb lett', 'nem változott', '4 cm-rel nagyobb lett'],
      answer: 'nem változott',
      keywords: ['kerület', 'átdarabolás', 'kivágás'],
      solution: `Számoljuk ki a kerületet a kivágás előtt és után!

- **Előtte:** 6 + 4 + 6 + 4 = **20 cm**.
- **Utána:** alul 6, jobb oldalt 2, befelé 2, felfelé 2, felül 4, bal oldalt 4 → 6 + 2 + 2 + 2 + 4 + 4 = **20 cm**.

A két eltűnt külső szakasz (2 + 2 cm) helyett két pontosan ugyanakkora belső szakasz (2 + 2 cm) keletkezett, ezért a kerület **nem változott**.

*Vigyázz: a terület valóban kisebb lett (4 cm²-rel), de a kerület ugyanannyi maradt!*`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '3.2',
      title: 'Sokszög belső szögei — hatszög',
      difficulty: 6,
      scenario: 'Egy **szabályos hatszög** alakú csempe minden belső szöge egyenlő.',
      question: 'Mekkora egy **belső szöge**?',
      visual: {
        type: 'formula',
        text: 'Belső szögek összege: (n−2)·180°'
      },
      options: ['60°', '108°', '120°', '135°'],
      answer: '120°',
      keywords: ['szög', 'szabályos sokszög', 'hatszög'],
      solution: `**Képlet:** egy $n$-oldalú sokszög belső szögeinek összege $(n-2) \\cdot 180°$.

Hatszögre ($n=6$):

$(6-2) \\cdot 180° = 4 \\cdot 180° = 720°$.

Szabályos hatszögnél minden szög egyenlő: $\\dfrac{720°}{6} = \\mathbf{120°}$.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Kavicsos sétaút a virágágyás körül',
      difficulty: 6,
      scenario: 'Egy parkban egy **4 m sugarú** kör alakú virágágyást egy **2 m széles**, körgyűrű alakú kavicsos sétaút vesz körül. A sétaútra **5 cm** vastagságban terítenek díszkavicsot. A kavicsot **0,5 m³**-es zsákokban szállítják (egy zsák nem bontható meg). ($\\pi \\approx 3{,}14$)',
      question: 'Legalább hány zsák díszkavicsot kell rendelni?',
      visual: {
        type: 'figure',
        width: 8,
        height: 8,
        shapes: [
          {
            kind: 'circle',
            c: [4, 4],
            r: 3,
            fill: '#e2e8f0',
            stroke: '#475569'
          },
          {
            kind: 'circle',
            c: [4, 4],
            r: 2,
            fill: '#bbf7d0',
            stroke: '#166534'
          },
          {
            kind: 'line',
            from: [4, 4],
            to: [6, 4],
            color: '#166534',
            width: 2
          },
          {
            kind: 'line',
            from: [6, 4],
            to: [7, 4],
            color: '#b91c1c',
            width: 2
          },
          {
            kind: 'text',
            at: [5, 4.45],
            text: '4 m',
            size: 12,
            color: '#166534'
          },
          {
            kind: 'text',
            at: [6.5, 4.45],
            text: '2 m',
            size: 12,
            color: '#b91c1c'
          },
          {
            kind: 'point',
            at: [4, 4],
            color: '#0f172a'
          }
        ]
      },
      options: ['2 zsák', '6 zsák', '7 zsák', '12 zsák'],
      answer: '7 zsák',
      keywords: ['körgyűrű', 'térfogat', 'mértékegység-átváltás', 'felfelé kerekítés'],
      solution: `**Külső sugár:** $R = 4 + 2 = 6\\text{ m}$, belső sugár $r = 4\\text{ m}$.

**Körgyűrű (sétaút) területe:**
$T = (R^2 - r^2)\\pi \\approx (6^2 - 4^2) \\cdot 3{,}14 = (36 - 16) \\cdot 3{,}14 = 20 \\cdot 3{,}14 = 62{,}8\\text{ m}^2$.

**Kavics térfogata** ($5\\text{ cm} = 0{,}05\\text{ m}$):
$V = 62{,}8 \\cdot 0{,}05 = 3{,}14\\text{ m}^3$.

**Zsákok száma:** $3{,}14 : 0{,}5 = 6{,}28$ — ezért legalább **7 zsák** kavics kell.

*A 2 zsák a 2 m szélességet tekinti sugárnak ($2^2 \\cdot 3{,}14 \\cdot 0{,}05$); a 12 zsák a teljes 6 m-es körrel számol a virágágyás kivonása nélkül; a 6 zsák pedig lefelé kerekít.*`
    }
  }
};
