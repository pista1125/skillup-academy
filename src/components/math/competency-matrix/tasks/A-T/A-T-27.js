export default {
  id: 'A-T-27',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Pont helye a rácson',
      difficulty: 1,
      scenario: 'A négyzetrácson az **első** jelzőszám azt mutatja, hányat lépünk **jobbra**, a **második**, hogy hányat **felfelé** a bal alsó saroktól.',
      question: 'Mi a **K** pont két jelzőszáma?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 5,
        points: [
          {
            label: 'K',
            x: 4,
            y: 2
          }
        ]
      },
      options: ['(2; 4)', '(3; 2)', '(4; 2)', '(4; 3)'],
      answer: '(4; 2)',
      keywords: ['jelzőszám', 'rács', 'leolvasás'],
      solution: `A bal alsó saroktól **4 lépést** megyünk jobbra, majd **2 lépést** felfelé, hogy elérjük a **K** pontot.

A K pont jelzőszámai tehát **(4; 2)**.

*A (2; 4) pontnál a két szám fel van cserélve.*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Origó koordinátái',
      difficulty: 1,
      scenario: 'A koordináta-rendszerben az **origó** a tengelyek metszéspontja.',
      question: 'Mik az origó koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -3,
        xMax: 3,
        yMin: -3,
        yMax: 3,
        points: [
          {
            label: 'O',
            x: 0,
            y: 0
          }
        ]
      },
      options: ['(0; 0)', '(1; 1)', '(0; 1)', '(−1; 0)'],
      answer: '(0; 0)',
      keywords: ['koordináta', 'origó'],
      solution: 'Az **origó** a két tengely közös pontja: $(0; 0)$.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Pont leolvasása a koordináta-rendszerből',
      difficulty: 1,
      scenario: 'A koordináta-rendszerben bejelöltük a $P$ pontot.',
      question: 'Mik a $P$ pont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        points: [
          {
            label: 'P',
            x: -4,
            y: -2
          }
        ]
      },
      options: ['(−4; −2)', '(−2; −4)', '(4; −2)', '(−4; 2)'],
      answer: '(−4; −2)',
      keywords: ['koordináta-rendszer', 'leolvasás', 'negatív koordináta'],
      solution: `Először az $x$ tengelyről (vízszintesen) olvassuk le az első koordinátát: $x = -4$.

Utána az $y$ tengelyről (függőlegesen) a másodikat: $y = -2$.

Tehát $P\\mathbf{(-4;\\ -2)}$.

*A (−2; −4) a két koordináta felcseréléséből adódó tipikus hiba.*`
    }
  }
};
