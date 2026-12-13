export default {
  id: 'S-K-26',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Teljes gráf élei',
      difficulty: 6,
      scenario: 'Egy osztálybulin **6 ember** mindegyike kezet fog mindenkivel **pontosan egyszer**.',
      question: 'Hány kézfogás történik?',
      options: ['6', '12', '15', '30'],
      answer: '15',
      keywords: ['gráf', 'kombinatorika'],
      solution: `**Párok száma (teljes gráf élei):**

$\${6 \\choose 2} = \\dfrac{6 \\cdot 5}{2} = \\mathbf{15}$$

**A helyes válasz: 15.**`
    }
  }
};
