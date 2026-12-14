export default {
  id: 'A-T-09',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Pont keresése a rácson',
      difficulty: 2,
      scenario: 'A négyzethálón az **első** szám azt mutatja, hányat lépünk **jobbra**, a **második** pedig azt, hányat **felfelé** a bal alsó saroktól.',
      question: 'Melyik pont található a **(4; 3)** helyen?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 1,
            y: 4
          },
          {
            label: 'B',
            x: 4,
            y: 1
          },
          {
            label: 'C',
            x: 4,
            y: 3
          },
          {
            label: 'D',
            x: 3,
            y: 4
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['helymeghatározás', 'jelzőszám', 'rács'],
      solution: `A bal alsó sarokból indulva lépjünk **4-et jobbra** és **3-at felfelé**.

Ott a **C** pont található.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Csillagkép pontja',
      difficulty: 2,
      scenario: 'A csillagkép négy fényes csillaga a koordináta-rendszerben látható.',
      question: 'Melyik csillag koordinátája **(−2; 3)**?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 2,
            y: 3
          },
          {
            label: 'B',
            x: -2,
            y: 3
          },
          {
            label: 'C',
            x: -2,
            y: -3
          },
          {
            label: 'D',
            x: 2,
            y: -3
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['koordináták', 'csillagkép'],
      solution: `**Lépések:**

1. $x = -2$ → balra 2-t.
2. $y = 3$ → fel 3-at.
3. Ez a **B** csillag.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Drónok a koordináta-rendszerben',
      difficulty: 2,
      scenario: 'Négy drón ($A, B, C, D$) pillanatnyi helyzetét mutatja a koordináta-rendszer.',
      question: 'Melyik drón található a **(−3; −2)** pontban?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        points: [
          {
            label: 'A',
            x: -2,
            y: -3
          },
          {
            label: 'B',
            x: -3,
            y: -2
          },
          {
            label: 'C',
            x: 3,
            y: -2
          },
          {
            label: 'D',
            x: -3,
            y: 2
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['koordináta-rendszer', 'síknegyed', 'leolvasás'],
      solution: `Az első szám az **$x$-koordináta** (vízszintes): $-3$ jelentése 3 egység balra az origótól.
A második szám az **$y$-koordináta** (függőleges): $-2$ jelentése 2 egység lefelé.

A $(-3; -2)$ pontban a **B** drón található.

*Az A pont koordinátái $(-2; -3)$ — itt felcserélődött a két koordináta.*`
    }
  }
};
