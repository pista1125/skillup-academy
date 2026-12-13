export default {
  id: 'A-K-40',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '3.1.1',
      thinkingSub: '3.3',
      title: 'Szabályos 12-szög',
      difficulty: 7,
      scenario: 'Egy **szabályos 12-szög** belső szögeit vizsgáljuk.',
      question: 'Mekkora a **szögek összege** és mekkora **egy szög**?',
      visual: {
        type: 'formula',
        text: 'szabályos 12-szög'
      },
      answer: 'Összeg: 1800°, egy szög: 150°',
      keywords: ['szög', 'sokszög'],
      solution: `Szögösszeg: $(12-2) \\cdot 180° = \\mathbf{1800°}$.

Egy szög: $\\dfrac{1800°}{12} = \\mathbf{150°}$.`
    }
  }
};
