export default {
  id: 'A-A-50',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Járda a homokozó körül',
      difficulty: 6,
      scenario: 'A homokozó **4 m** hosszú és **3 m** széles téglalap. Körülötte mindenhol **1 m** széles járdát raknak le (a sarkokban is).',
      question: 'Mekkora a **járda** területe?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [6, 0],
              [6, 5],
              [0, 5]
            ],
            fill: '#d6d3d1',
            stroke: '#44403c'
          },
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [5, 1],
              [5, 4],
              [1, 4]
            ],
            fill: '#fde68a',
            stroke: '#92400e',
            label: 'homok'
          }
        ]
      },
      options: ['14 m²', '18 m²', '26 m²', '30 m²'],
      answer: '18 m²',
      keywords: ['terület', 'kivonás', 'keret'],
      solution: `A járdával együtt a terület 1 + 4 + 1 = **6 m** hosszú és 1 + 3 + 1 = **5 m** széles:
6 · 5 = **30 m²**.

A homokozó: 4 · 3 = **12 m²**.

A járda: 30 − 12 = **18 m²**.

*A 14 m² úgy jönne ki, ha a sarkokat kihagynánk (4 + 4 + 3 + 3) — de a sarkokba is jut járda.*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Biztonsági zóna játszótéren',
      difficulty: 5,
      scenario: 'Egy **10 m × 6 m**-es téglalap alakú játszótér köré **1 m széles** egyenletes biztonsági zónát alakítanak ki (szegélyezés).',
      question: 'Mekkora **csak a biztonsági zóna** (szegély) területe?',
      visual: {
        type: 'rectangle',
        widthM: 12,
        heightM: 8,
        label: 'zóna',
        fill: '#d0d0d0',
        unit: 'm'
      },
      options: ['28 m²', '32 m²', '36 m²', '60 m²'],
      answer: '36 m²',
      keywords: ['terület', 'kivonás', 'szegély'],
      solution: `**Külső téglalap** (játszótér + 1 m minden oldalon):

- szélesség: $10 + 2 = 12$ m
- magasság: $6 + 2 = 8$ m
- terület: $12 \\cdot 8 = 96$ m²

**Belső (maga a játszótér):** $10 \\cdot 6 = 60$ m².

**Szegély területe:** $96 - 60 = \\mathbf{36}$ m².`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Sétány a szökőkút körül',
      difficulty: 6,
      scenario: 'Egy kör alakú szökőkút sugara **3 m**. Körülötte **2 m** széles, körgyűrű alakú sétányt építenek.',
      question: 'Mekkora a sétány területe? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'circle',
            c: [3, 3],
            r: 2.5,
            fill: '#d6d3d1',
            stroke: '#44403c'
          },
          {
            kind: 'circle',
            c: [3, 3],
            r: 1.5,
            fill: '#bae6fd',
            stroke: '#0369a1'
          },
          {
            kind: 'line',
            from: [3, 3],
            to: [4.5, 3],
            color: '#0369a1'
          },
          {
            kind: 'line',
            from: [4.5, 3],
            to: [5.5, 3],
            color: '#44403c'
          },
          {
            kind: 'text',
            at: [3.75, 3.35],
            text: '3 m',
            size: 12
          },
          {
            kind: 'text',
            at: [5, 3.35],
            text: '2 m',
            size: 12
          }
        ]
      },
      options: ['≈ 12,56 m²', '≈ 31,4 m²', '≈ 50,24 m²', '≈ 78,5 m²'],
      answer: '≈ 50,24 m²',
      keywords: ['kör területe', 'körgyűrű'],
      solution: `Külső sugár: $R = 3 + 2 = 5$ m.

$T = (R^2 - r^2) \\cdot \\pi \\approx (25 - 9) \\cdot 3{,}14 = 16 \\cdot 3{,}14 = \\mathbf{50{,}24}$ m².

*A ≈ 78,5 m² a szökőkúttal együtt mért teljes kör; a ≈ 12,56 m² egy 2 m sugarú kör lenne.*`
    }
  }
};
