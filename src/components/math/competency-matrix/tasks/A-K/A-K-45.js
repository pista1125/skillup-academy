export default {
  id: 'A-K-45',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.6',
      title: 'Elfordított négyzet a négyzetben',
      difficulty: 7,
      scenario: 'Egy **6 cm × 6 cm**-es nagy négyzet oldalainak felezőpontjait összekötöttük, így kaptuk a kék, elfordított négyzetet.',
      question: 'Hány **cm²** a kék négyzet területe?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [6, 0],
              [6, 6],
              [0, 6]
            ],
            fill: '#f8fafc',
            stroke: '#334155'
          },
          {
            kind: 'polygon',
            points: [
              [3, 0],
              [6, 3],
              [3, 6],
              [0, 3]
            ],
            fill: '#93c5fd',
            stroke: '#1e40af'
          }
        ]
      },
      options: ['12 cm²', '18 cm²', '24 cm²', '36 cm²'],
      answer: '18 cm²',
      keywords: ['terület', 'átdarabolás', 'négyzet'],
      solution: `Számoljuk ki a nagy négyzet területét, majd hasonlítsuk össze a kék résszel!

- A nagy négyzet területe: 6 · 6 = **36 cm²**.
- Ha a négy fehér sarokháromszöget behajtjuk a kék négyzet belsejébe, pontosan lefedik a kék négyzetet!
- Vagyis a kék négyzet pontosan a nagy négyzet **fele**: 36 : 2 = **18 cm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.3',
      title: 'Körgyűrű becslés',
      difficulty: 7,
      scenario: 'Egy **6 × 6**-os négyzetbe egy **4 × 4**-es négyzetet rajzolunk középre. A köztes rész (keret) a kérdés.',
      question: 'Mekkora a **keretterület**?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 6,
        label: 'keret',
        fill: '#fff0a0',
        unit: 'cm'
      },
      options: ['12', '16', '20', '36'],
      answer: '20',
      keywords: ['terület', 'különbség'],
      solution: '$T = 6^2 - 4^2 = 36 - 16 = \\mathbf{20}$ területegység.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Kavicsos sétaút a szökőkút körül',
      difficulty: 6,
      scenario: 'Egy kör alakú szökőkút sugara **3 m**. Körülötte egyenletesen **2 m** széles, körgyűrű alakú kavicsos sétaút fut körbe. **1 m²** sétaút kavicsfeltöltése **4500 Ft**-ba kerül. ($\\pi \\approx 3{,}14$)',
      question: 'Mennyibe kerül a sétaút kavicsfeltöltése?',
      visual: {
        type: 'figure',
        width: 8,
        height: 8,
        shapes: [
          {
            kind: 'circle',
            c: [4, 4],
            r: 3.2,
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'circle',
            c: [4, 4],
            r: 1.92,
            fill: '#bae6fd',
            stroke: '#0284c7'
          },
          {
            kind: 'line',
            from: [4, 4],
            to: [5.92, 4],
            color: '#0369a1',
            width: 2
          },
          {
            kind: 'text',
            at: [4.96, 4.35],
            text: '3 m',
            size: 12,
            color: '#0369a1'
          },
          {
            kind: 'line',
            from: [5.92, 4],
            to: [7.2, 4],
            color: '#b91c1c',
            width: 2.2
          },
          {
            kind: 'text',
            at: [6.56, 3.55],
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
      options: ['56 520 Ft', '113 040 Ft', '226 080 Ft', '353 250 Ft'],
      answer: '226 080 Ft',
      keywords: ['körgyűrű', 'kör területe', 'költségszámítás'],
      solution: `**1. Sugarai:** belső sugár $r = 3\\text{ m}$, külső sugár $R = 3 + 2 = 5\\text{ m}$.

**2. A körgyűrű területe:**
$T = R^2 \\pi - r^2 \\pi = (5^2 - 3^2) \\cdot 3{,}14 = (25 - 9) \\cdot 3{,}14 = 16 \\cdot 3{,}14 = 50{,}24\\text{ m}^2$.

**3. Költség:**
$50{,}24 \\cdot 4500 = \\mathbf{226\\,080\\text{ Ft}}$.

*Az 56 520 Ft nagyon gyakori hiba: $(R - r)^2 \\pi = 2^2 \\cdot 3{,}14 = 12{,}56\\text{ m}^2$-rel számol; a 353 250 Ft a szökőkút területét sem vonja le.*`
    }
  }
};
