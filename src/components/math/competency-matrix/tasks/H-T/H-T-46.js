export default {
  id: 'H-T-46',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.3.1',
      thinkingSub: '1.4',
      title: 'Keksztartalék',
      difficulty: 2,
      scenario: 'Egy nagy dobozban **48 darab** keksz van. A család naponta **6 darabot** eszik meg belőle.',
      question: 'Hány **napra** elég egy doboz keksz?',
      visual: {
        type: 'formula',
        formula: 'napok = összes keksz : napi adag',
        variables: [
          {
            name: 'összes keksz',
            desc: '48 db'
          },
          {
            name: 'napi adag',
            desc: '6 db'
          }
        ]
      },
      options: ['6 napra', '7 napra', '8 napra', '9 napra'],
      answer: '8 napra',
      keywords: ['szabály', 'osztás', 'behelyettesítés'],
      solution: `Helyettesítsük be a számokat a szabályba:

48 : 6 = **8 napra** elég a keksz.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Babapelenka — csomag',
      difficulty: 2,
      scenario: 'Egy baba naponta 6 pelenkát használ, egy csomagban 72 db van.',
      question: 'Hány **napra** elég egy csomag?',
      visual: {
        type: 'formula',
        formula: 'napok = 72 ÷ 6',
        variables: [
          {
            name: 'db/nap',
            desc: '6'
          }
        ],
        example: {
          '': ''
        }
      },
      options: ['10', '11', '12', '14'],
      answer: '12',
      keywords: ['osztás', 'hányados'],
      solution: '$72 \\div 6 = \\mathbf{12}$ nap.'
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '1.4',
      title: 'Alkatrész nagyítása 2 : 5 arányban',
      difficulty: 3,
      scenario: 'Egy tervező **2 : 5** arányban készít nagyított modellt egy alkatrész tervrajzáról (a tervrajzon lévő **2 cm** a modellen **5 cm**-nek felel meg).',
      question: 'Hány centiméter hosszú a modellen az a rész, amelyik a tervrajzon **6,4 cm**?',
      visual: {
        type: 'figure',
        width: 10,
        height: 3.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 1.1],
              [2.5, 1.1],
              [2.5, 2.5],
              [0.5, 2.5]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af',
            label: 'Rajz'
          },
          {
            kind: 'line',
            from: [3, 1.8],
            to: [4.3, 1.8],
            arrow: true,
            color: '#0f172a',
            width: 2
          },
          {
            kind: 'text',
            at: [3.65, 2.3],
            text: '2 : 5',
            size: 13
          },
          {
            kind: 'polygon',
            points: [
              [4.7, 0.8],
              [9.5, 0.8],
              [9.5, 2.8],
              [4.7, 2.8]
            ],
            fill: '#fef3c7',
            stroke: '#b45309',
            label: 'Modell'
          },
          {
            kind: 'dim',
            from: [0.5, 1.1],
            to: [2.5, 1.1],
            text: '6,4 cm',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [4.7, 0.8],
            to: [9.5, 0.8],
            text: '? cm',
            offset: -0.45
          }
        ]
      },
      options: ['12,8 cm', '15 cm', '16 cm', '32 cm'],
      answer: '16 cm',
      keywords: ['méretarány nem 1-hez', 'nagyítás'],
      solution: `A $2 : 5$ arány azt jelenti, hogy a modellen minden méret $\\dfrac{5}{2} = 2{,}5$-szerese a rajzénak:
$$6{,}4 \\cdot \\frac{5}{2} = 3{,}2 \\cdot 5 = \\mathbf{16}\\text{ cm.}$$

*A 32 cm akkor jönne ki, ha csak 5-tel szoroznánk, és elfelejtenénk 2-vel osztani.*`
    }
  }
};
