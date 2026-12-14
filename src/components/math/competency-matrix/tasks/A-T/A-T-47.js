export default {
  id: 'A-T-47',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Háromszög alakú zászló kerülete',
      difficulty: 2,
      scenario: 'A képen látható háromszög alakú papírzászló alapja **8 cm**, a másik két oldala egyaránt **6 cm** hosszú.',
      question: 'Mekkora a zászló **kerülete**?',
      visual: {
        type: 'triangle',
        base: 8,
        side: 6,
        unit: 'cm'
      },
      options: ['14 cm', '18 cm', '20 cm', '22 cm'],
      answer: '20 cm',
      keywords: ['kerület', 'háromszög'],
      solution: `A háromszög kerülete a három oldal hosszának összege:

8 + 6 + 6 = **20 cm**.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Háromszög belső szögei',
      difficulty: 1,
      scenario: 'Egy háromszög belső szögeinek összege állandó.',
      question: 'Mekkora ez az összeg?',
      visual: {
        type: 'triangle',
        type2: 'general',
        base: 6,
        side: 5,
        unit: 'cm'
      },
      options: ['90°', '180°', '270°', '360°'],
      answer: '180°',
      keywords: ['szög', 'háromszög'],
      solution: 'Minden háromszög belső szögeinek összege $\\mathbf{180°}$.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Egyenlő szárú háromszög alapon fekvő szöge',
      difficulty: 2,
      scenario: 'Egy egyenlő szárú háromszög szárszöge (a két egyenlő szár által bezárt csúcsszög) **50°**.',
      question: 'Mekkora a háromszög egyik alapon fekvő szöge?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 0.8],
              [6, 0.8],
              [4, 4.7]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [4, 3.85],
            text: '50°',
            size: 13
          },
          {
            kind: 'text',
            at: [2.6, 1.2],
            text: '?',
            size: 14,
            color: '#dc2626'
          }
        ]
      },
      options: ['50°', '65°', '80°', '130°'],
      answer: '65°',
      keywords: ['háromszög', 'egyenlő szárú háromszög', 'belső szögek'],
      solution: `A háromszög belső szögeinek összege $180^\\circ$, és az egyenlő szárú háromszögben a két alapon fekvő szög egyenlő.

A két alapon fekvő szög összege: $180^\\circ - 50^\\circ = 130^\\circ$.

Egy alapon fekvő szög: $130^\\circ : 2 = \\mathbf{65^\\circ}$.

*A 130° a két alapon fekvő szög összege, a 80° pedig akkor jönne ki, ha az 50°-ot vennénk alapon fekvő szögnek.*`
    }
  }
};
