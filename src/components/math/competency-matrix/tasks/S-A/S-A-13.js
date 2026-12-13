export default {
  id: 'S-A-13',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.7',
      thinkingSub: '2.3',
      title: 'Úthálózat — város-gráf',
      difficulty: 3,
      scenario: 'Négy település (P, Q, R, S) között utak vannak. Az éleket a gráf mutatja: P–Q, P–R, Q–R, Q–S, R–S.',
      question: 'Hány **különböző él** (út) van a gráfban?',
      options: ['3', '4', '5', '6'],
      answer: '5',
      keywords: ['gráf', 'élek', 'számolás'],
      solution: `**Az élek felsorolása:**

1. P–Q
2. P–R
3. Q–R
4. Q–S
5. R–S

Összesen **5 él**.

**A helyes válasz: 5.**`
    }
  }
};
