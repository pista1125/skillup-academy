export default {
  id: 'A-K-43',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '3.2.1',
      thinkingSub: '3.3',
      title: 'Háló területe → felszín',
      difficulty: 6,
      scenario: 'Egy kocka hálóját lerajzoltuk, területe **54 cm²**.',
      question: 'Mekkora a kocka **éle**?',
      visual: {
        type: 'cubeNets'
      },
      options: ['2 cm', '3 cm', '6 cm', '9 cm'],
      answer: '3 cm',
      keywords: ['felszín', 'háló'],
      solution: `Háló területe = felszín: $6a^2 = 54$.

$a^2 = 9 \\Rightarrow a = \\mathbf{3}$ cm.`
    }
  }
};
