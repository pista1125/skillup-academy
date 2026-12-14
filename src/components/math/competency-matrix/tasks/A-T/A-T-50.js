export default {
  id: 'A-T-50',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Hajó útja délre',
      difficulty: 2,
      scenario: 'A kincses térképen a hajó (**H**) **3 rácsközt** halad egyenesen **dél (D)** felé.',
      question: 'Melyik szigethez érkezik meg?',
      visual: {
        type: 'treasureMap',
        gridW: 7,
        gridH: 6,
        start: {
          x: 4,
          y: 5,
          label: 'H'
        },
        islands: [
          {
            x: 4,
            y: 2,
            label: 'A'
          },
          {
            x: 4,
            y: 3,
            label: 'B'
          },
          {
            x: 1,
            y: 5,
            label: 'C'
          },
          {
            x: 6,
            y: 2,
            label: 'D'
          }
        ]
      },
      options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
      answer: 'A sziget',
      keywords: ['égtájak', 'dél', 'térkép'],
      solution: `A **dél (D)** irány a térképen egyenesen **lefelé** mutat.

A hajótól (H) 3 rácsközt lefelé lépve pontosan az **A szigethez** érkezünk.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Hajó délre',
      difficulty: 2,
      scenario: 'A hajó a **(4; 5)** pontból **2 mezőt délre** halad.',
      question: 'Hol lesz?',
      visual: {
        type: 'treasureMap',
        gridW: 7,
        gridH: 7,
        start: {
          x: 4,
          y: 5,
          label: 'H'
        },
        islands: [
          {
            x: 4,
            y: 3,
            label: 'V'
          }
        ]
      },
      options: ['(4; 3)', '(4; 7)', '(2; 5)', '(6; 5)'],
      answer: '(4; 3)',
      keywords: ['égtájak', 'koordináta'],
      solution: 'Délre: $y$ csökken. $(4; 5) \\to (\\mathbf{4; 3})$.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Tájfutó légvonalbeli távolsága',
      difficulty: 4,
      scenario: 'Egy tájfutó a rajtponttól pontosan **500 m**-t fut egyenesen keletre, majd derékszögben északra fordul, és további **1200 m**-t tesz meg.',
      question: 'Milyen messze van ekkor a rajtponttól **légvonalban**?',
      visual: {
        type: 'figure',
        width: 9,
        height: 6.5,
        shapes: [
          {
            kind: 'line',
            from: [1.5, 1],
            to: [4.5, 1],
            color: '#2563eb',
            arrow: true,
            width: 2.5
          },
          {
            kind: 'line',
            from: [4.5, 1],
            to: [4.5, 5.6],
            color: '#2563eb',
            arrow: true,
            width: 2.5
          },
          {
            kind: 'line',
            from: [1.5, 1],
            to: [4.5, 5.6],
            color: '#dc2626',
            dashed: true,
            width: 2.2
          },
          {
            kind: 'rightAngle',
            at: [4.5, 1],
            d1: [-1, 0],
            d2: [0, 1]
          },
          {
            kind: 'point',
            at: [1.5, 1],
            label: 'Rajt',
            color: '#16a34a'
          },
          {
            kind: 'dim',
            from: [1.5, 1],
            to: [4.5, 1],
            text: '500 m',
            offset: -0.5
          },
          {
            kind: 'dim',
            from: [4.5, 1],
            to: [4.5, 5.6],
            text: '1200 m',
            offset: -0.85
          },
          {
            kind: 'dim',
            from: [1.5, 1],
            to: [4.5, 5.6],
            text: '?',
            offset: 0.45
          }
        ]
      },
      options: ['700 m', '1300 m', '1500 m', '1700 m'],
      answer: '1300 m',
      keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'légvonal'],
      solution: `A keleti és északi szakasz derékszöget zár be, a légvonalbeli távolság pedig a derékszögű háromszög átfogója.

A Pitagorasz-tétellel (százasokban számolva: 5 és 12):

$c = \\sqrt{500^2 + 1200^2} = \\sqrt{250\\,000 + 1\\,440\\,000} = \\sqrt{1\\,690\\,000} = \\mathbf{1300}$ m.

*Az 1700 m a megtett teljes úthossz ($500 + 1200$), a 700 m pedig a két szakasz különbsége.*`
    }
  }
};
