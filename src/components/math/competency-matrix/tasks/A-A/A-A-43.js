export default {
  id: 'A-A-43',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Találkozás félúton',
      difficulty: 3,
      scenario: 'Anna és Bori egy egyenes utca két végén laknak. A számegyenesen Anna háza a **2**-nél, Bori háza a **10**-nél van (egy egység 100 m). Pontosan félúton akarnak találkozni.',
      question: 'Melyik számnál lesz a találkozási pont?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 12,
        divisions: 12,
        labelEvery: 1,
        points: [
          {
            x: 2,
            label: 'Anna'
          },
          {
            x: 10,
            label: 'Bori'
          }
        ]
      },
      options: ['4', '5', '6', '8'],
      answer: '6',
      keywords: ['felezőpont', 'számegyenes', 'távolság'],
      solution: `A két ház távolsága: 10 − 2 = **8** egység.

Ennek a fele 4 egység. Annától 4 egységet lépve: 2 + 4 = **6**.

(Ellenőrzés: Boritól is 10 − 6 = 4 egység.)`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Felezőpont',
      difficulty: 4,
      scenario: 'Az $A(−2; 4)$ és $B(6; −2)$ szakasz **felezőpontját** keressük.',
      question: 'Mik a felezőpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 7,
        yMin: -5,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: -2,
            y: 4
          },
          {
            label: 'B',
            x: 6,
            y: -2
          }
        ]
      },
      options: ['(2; 1)', '(4; 2)', '(2; 2)', '(1; 2)'],
      answer: '(2; 1)',
      keywords: ['koordináta', 'felezőpont'],
      solution: '$F = \\left(\\dfrac{-2+6}{2}; \\dfrac{4+(-2)}{2}\\right) = (\\mathbf{2; 1})$.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'A híd közepe',
      difficulty: 3,
      scenario: 'Egy híd két pillére a térképen az $A(-3; 4)$ és a $B(5; -2)$ pontban van. A híd közepére lámpát tesznek.',
      question: 'Mik a lámpa helyének koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 6,
        yMin: -3,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: -3,
            y: 4
          },
          {
            label: 'B',
            x: 5,
            y: -2
          }
        ],
        lines: [
          {
            x1: -3,
            y1: 4,
            x2: 5,
            y2: -2
          }
        ]
      },
      options: ['(1; 1)', '(4; −3)', '(2; 2)', '(1; 3)'],
      answer: '(1; 1)',
      keywords: ['felezőpont', 'koordináták'],
      solution: `A felezőpont koordinátái a végpontok koordinátáinak átlagai:

$F = \\left(\\dfrac{-3 + 5}{2};\\ \\dfrac{4 + (-2)}{2}\\right) = \\mathbf{(1; 1)}$.

*A (4; −3) a különbségek fele — az a felezőpont **eltolása** A-hoz képest, nem a helye.*`
    }
  }
};
