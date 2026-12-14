export default {
  id: 'H-T-50',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '1.4',
      title: 'Családi életkorok',
      difficulty: 4,
      scenario: 'Bogi **10 éves**, az édesapja **28 évvel** idősebb nála, a nagypapája pedig **26 évvel** idősebb az édesapjánál.',
      question: 'Hány éves Bogi **nagypapája**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Bogi',
            formula: '10 év',
            result: '10'
          },
          {
            label: 'Apa',
            formula: '10 + 28',
            result: '38'
          },
          {
            label: 'Nagypapa',
            formula: '38 + 26',
            result: '?'
          }
        ]
      },
      options: ['54 éves', '62 éves', '64 éves', '66 éves'],
      answer: '64 éves',
      keywords: ['összefüggés', 'életkor', 'összeadás'],
      solution: `Először Bogi apukájának kora: 10 + 28 = **38 év**.

A nagypapa 26 évvel idősebb nála: 38 + 26 = **64 éves**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Családfa — nagymama kora',
      difficulty: 3,
      scenario: 'Pali 11 éves, édesanyja 27 évvel idősebb nála, a nagymama pedig 29 évvel idősebb édesanyjánál.',
      question: 'Hány éves a **nagymama**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Pali',
            formula: '11',
            result: ''
          },
          {
            label: 'Anya',
            formula: '11 + 27',
            result: '38'
          },
          {
            label: 'Nagymama',
            formula: '38 + 29',
            result: '?'
          }
        ]
      },
      options: ['65', '66', '67', '70'],
      answer: '67',
      keywords: ['összeadás', 'életkor'],
      solution: '$11 + 27 + 29 = \\mathbf{67}$ év.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '1.4',
      title: 'Nagymama és unoka kora',
      difficulty: 4,
      scenario: 'Anna nagymamája pontosan **5-ször** annyi idős, mint Anna. A két életkor összege **78 év**.',
      question: 'Hány éves Anna nagymamája?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Anna kora',
            formula: 'x év'
          },
          {
            label: 'Nagymama kora',
            formula: '5 · x év'
          },
          {
            label: 'Összesen',
            formula: 'x + 5x = 78'
          }
        ]
      },
      options: ['13 éves', '60 éves', '65 éves', '68 éves'],
      answer: '65 éves',
      keywords: ['elsőfokú egyenlet', 'szöveges feladat'],
      solution: `Jelölje Anna korát $x$, ekkor a nagymama $5x$ éves. Az egyenlet:
$$x + 5x = 78 \\implies 6x = 78 \\implies x = 13.$$

Anna 13 éves, a nagymamája pedig $5 \\cdot 13 = \\mathbf{65}$ éves.

*Csapda: a 13 éves Anna kora, de a kérdés a nagymama életkorára vonatkozik.*`
    }
  }
};
