export default {
  id: 'A-T-43',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Távolság a szigetig',
      difficulty: 2,
      scenario: 'A térképen a hajó (**H**) és a sziget (**S**) egy sorban van. Egy rácsköz **1 km**-t jelent.',
      question: 'Hány kilométerre van a sziget a hajótól?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 5,
        start: {
          x: 2,
          y: 3,
          label: 'H'
        },
        islands: [
          {
            x: 7,
            y: 3,
            label: 'S'
          }
        ]
      },
      options: ['4 km', '5 km', '6 km', '7 km'],
      answer: '5 km',
      keywords: ['távolság', 'térkép', 'rács'],
      solution: `Számoljuk meg a rácsközöket a **H** ponttól kelet felé az **S** szigetig!

7 − 2 = **5 rácsköz**, vagyis **5 km**.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Kincseshajó távolsága',
      difficulty: 2,
      scenario: 'A térképen a hajó (H) a **(1; 2)**, a kincs (K) a **(5; 2)** pontban van.',
      question: 'Mekkora a **vízszintes** távolság?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 5,
        start: {
          x: 1,
          y: 2,
          label: 'H'
        },
        islands: [
          {
            x: 5,
            y: 2,
            label: 'K'
          }
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '4',
      keywords: ['koordináta', 'távolság'],
      solution: '$|5 - 1| = \\mathbf{4}$ rácsegység.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Zászlórúd rögzítőkábele',
      difficulty: 3,
      scenario: 'Egy függőleges, **8 m** magas zászlórúd tetejétől egyenes acélkábelt feszítenek ki a vízszintes talajon lévő rögzítési pontig, amely a rúd aljától **6 m** távolságra van.',
      question: 'Milyen hosszú az acélkábel?',
      visual: {
        type: 'figure',
        width: 9,
        height: 6.5,
        shapes: [
          {
            kind: 'line',
            from: [2, 1],
            to: [2, 5.8],
            color: '#334155',
            width: 3
          },
          {
            kind: 'line',
            from: [2, 1],
            to: [6.8, 1],
            color: '#15803d',
            width: 2.5
          },
          {
            kind: 'line',
            from: [2, 5.8],
            to: [6.8, 1],
            color: '#2563eb',
            dashed: true,
            width: 2.5
          },
          {
            kind: 'rightAngle',
            at: [2, 1],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [2, 1],
            to: [2, 5.8],
            text: '8 m',
            offset: 0.6
          },
          {
            kind: 'dim',
            from: [2, 1],
            to: [6.8, 1],
            text: '6 m',
            offset: -0.5
          },
          {
            kind: 'dim',
            from: [2, 5.8],
            to: [6.8, 1],
            text: '?',
            offset: 0.45
          }
        ]
      },
      options: ['7 m', '10 m', '14 m', '100 m'],
      answer: '10 m',
      keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'átfogó'],
      solution: `A rúd, a talaj és a kábel derékszögű háromszöget alkot, ahol a kábel az átfogó.

A Pitagorasz-tétellel:

$c^2 = 6^2 + 8^2 = 36 + 64 = 100$.

$c = \\sqrt{100} = \\mathbf{10}$ m.

*A 100 m-nél elmaradt a négyzetgyökvonás, a 14 m pedig egyszerűen a két befogó összege.*`
    }
  }
};
