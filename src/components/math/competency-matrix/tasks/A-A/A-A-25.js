export default {
  id: 'A-A-25',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'A legrövidebb út a rácson',
      difficulty: 4,
      scenario: 'A hajó (H) csak a rácsvonalak mentén haladhat: észak, dél, kelet vagy nyugat felé. El akar jutni a **K** szigetre.',
      question: 'Legkevesebb hány rácsnyi utat kell megtennie?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 6,
        start: {
          label: 'H',
          x: 1,
          y: 1
        },
        islands: [
          {
            label: 'K',
            x: 6,
            y: 4
          }
        ]
      },
      options: ['5', '7', '8', '9'],
      answer: '8',
      keywords: ['útvonal', 'rács', 'legrövidebb út'],
      solution: `Keletre a H-tól a K-ig 6 − 1 = **5** rácsnyi a különbség, északra 4 − 1 = **3** rácsnyi.

Bármilyen sorrendben lépünk, legalább 5 + 3 = **8** rácsnyit kell megtenni.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Léghajó útvonala',
      difficulty: 4,
      scenario: 'Egy léghajó **(3; 2)** pontból indul. Útvonala: **északra 4**, majd **keletre 3**, majd **délre 1**.',
      question: 'Melyik koordinátájú pontban ér földet?',
      visual: {
        type: 'treasureMap',
        gridW: 10,
        gridH: 8,
        start: {
          x: 3,
          y: 2,
          label: 'L'
        },
        islands: [
          {
            x: 6,
            y: 5,
            label: 'X'
          }
        ]
      },
      options: ['(6; 5)', '(6; 6)', '(7; 5)', '(3; 5)'],
      answer: '(6; 5)',
      keywords: ['koordináta', 'égtájak', 'útvonal'],
      solution: `Induló pont: $(3;\\,2)$.

- Észak 4: $y$ nő 4-gyel $\\to (3;\\,6)$
- Kelet 3: $x$ nő 3-mal $\\to (6;\\,6)$
- Dél 1: $y$ csökken 1-gyel $\\to (6;\\,5)$

**A léghajó földet ér: $(6;\\,5)$.**`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Sodródó léggömb',
      difficulty: 4,
      scenario: 'Egy léggömb a $(-3; 2)$ pontból indul. A szél először **4** egységgel keletre (pozitív $x$), aztán **5** egységgel délre, végül **2** egységgel nyugatra sodorja.',
      question: 'Melyik pontban köt ki a léggömb?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        points: [
          {
            label: 'S',
            x: -3,
            y: 2
          }
        ]
      },
      options: ['(−1; −3)', '(1; −3)', '(−1; 7)', '(3; −3)'],
      answer: '(−1; −3)',
      keywords: ['koordináták', 'eltolás', 'égtájak'],
      solution: `- keletre 4: $x = -3 + 4 = 1$,
- délre 5: $y = 2 - 5 = -3$,
- nyugatra 2: $x = 1 - 2 = -1$.

Végpont: $\\mathbf{(-1; -3)}$.`
    }
  }
};
