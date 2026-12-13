export default {
  id: 'A-A-42',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Kettévágott négyzet',
      difficulty: 5,
      scenario: 'Egy **8 cm** oldalú, négyzet alakú papírlapot az átlója mentén kettévágunk. Két egyforma háromszöget kapunk.',
      question: 'Mekkora **egy** háromszög területe?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [5, 1],
              [5, 5],
              [1, 5]
            ],
            fill: '#fef08a',
            stroke: '#854d0e'
          },
          {
            kind: 'line',
            from: [1, 1],
            to: [5, 5],
            color: '#854d0e',
            dashed: true
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [5, 1],
            text: '8 cm',
            offset: -0.45
          }
        ]
      },
      options: ['8 cm²', '16 cm²', '32 cm²', '64 cm²'],
      answer: '32 cm²',
      keywords: ['terület', 'háromszög', 'négyzet fele'],
      solution: `A négyzet területe: 8 · 8 = **64 cm²**.

Az átló két egyforma részre vágja, így egy háromszög: 64 : 2 = **32 cm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Jelzőtábla — háromszög',
      difficulty: 3,
      scenario: 'Egy háromszög alakú jelzőtábla alapja **60 cm**, magassága **52 cm**.',
      question: 'Mekkora a területe?',
      visual: {
        type: 'triangle',
        type2: 'isosceles',
        base: 60,
        side: 60,
        unit: 'cm'
      },
      options: ['520 cm²', '780 cm²', '1560 cm²', '3120 cm²'],
      answer: '1560 cm²',
      keywords: ['terület', 'háromszög'],
      solution: '$T = \\dfrac{60 \\cdot 52}{2} = \\mathbf{1560}$ cm².'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'A tilalmi tábla piros szegélye',
      difficulty: 6,
      scenario: 'Egy kör alakú tilalmi tábla átmérője **60 cm**. A szélén **6 cm** széles piros gyűrű fut körbe.',
      question: 'Mekkora a piros gyűrű területe? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'circle',
            c: [3, 3],
            r: 2.6,
            fill: '#dc2626',
            stroke: '#7f1d1d'
          },
          {
            kind: 'circle',
            c: [3, 3],
            r: 2.08,
            fill: '#ffffff',
            stroke: '#7f1d1d'
          },
          {
            kind: 'line',
            from: [0.4, 3],
            to: [5.6, 3],
            color: '#334155',
            dashed: true
          },
          {
            kind: 'text',
            at: [3, 3.45],
            text: '60 cm'
          }
        ]
      },
      options: ['≈ 113 cm²', '≈ 1017 cm²', '≈ 1130 cm²', '≈ 2826 cm²'],
      answer: '≈ 1017 cm²',
      keywords: ['kör területe', 'körgyűrű'],
      solution: `Külső sugár $R = 30$ cm, belső sugár $r = 30 - 6 = 24$ cm.

$T = (R^2 - r^2) \\cdot \\pi \\approx (900 - 576) \\cdot 3{,}14 = 324 \\cdot 3{,}14 \\approx \\mathbf{1017}$ cm².

*A ≈ 2826 cm² az egész tábla, a ≈ 113 cm² egy 6 cm sugarú kör.*`
    }
  }
};
