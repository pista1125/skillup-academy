export default {
  id: 'A-A-23',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Háromszög területe — virágágyás',
      difficulty: 3,
      scenario: 'Egy háromszög alakú virágágyás alapja **8 m**, hozzá tartozó magassága **5 m**.',
      question: 'Mekkora a **területe**?',
      visual: {
        type: 'triangle',
        type2: 'right',
        base: 8,
        side: 5,
        unit: 'm'
      },
      options: ['13 m²', '20 m²', '40 m²', '80 m²'],
      answer: '20 m²',
      keywords: ['terület', 'háromszög'],
      solution: '$T = \\dfrac{a \\cdot m}{2} = \\dfrac{8 \\cdot 5}{2} = \\mathbf{20}$ m².'
    }
  }
};
