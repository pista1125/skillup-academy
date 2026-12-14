export default {
  id: 'H-T-38',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '1.4',
      title: 'Szabálygép: hozzáadás',
      difficulty: 2,
      scenario: 'A szabálygép minden bemenő számhoz ugyanazt a számot adja hozzá, hogy megkapja a kimenő számot.',
      question: 'Melyik szám kerül a kérdőjel helyére?',
      visual: {
        type: 'table',
        caption: 'Szabálygép',
        headers: ['Bemenet', '3', '8', '15', '24'],
        rows: [
          ['Kimenet', '10', '15', '22', '?']
        ]
      },
      options: ['29', '30', '31', '32'],
      answer: '31',
      keywords: ['szabálygép', 'táblázat', 'összeadás'],
      solution: `Nézzük meg a párokat: 3 + 7 = 10, 8 + 7 = 15, 15 + 7 = 22. A szabály: **adj hozzá 7-et**.

Ezért a 24-ből: 24 + 7 = **31**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Zenei ritmus — ütemek',
      difficulty: 2,
      scenario: 'Egy dal négy szakaszának ütemszámát ábrázoltuk.',
      question: 'Melyik szakasz a **leghosszabb**?',
      visual: {
        type: 'barChart',
        xLabel: 'Szakasz',
        yLabel: 'Ütem',
        bars: [
          {
            label: 'Bevezető',
            value: 8
          },
          {
            label: 'Versszak',
            value: 16
          },
          {
            label: 'Refrén',
            value: 12
          },
          {
            label: 'Híd',
            value: 6
          }
        ]
      },
      options: ['Bevezető', 'Versszak', 'Refrén', 'Híd'],
      answer: 'Versszak',
      keywords: ['oszlopdiagram', 'maximum'],
      solution: 'A **versszak** 16 ütemes — a leghosszabb.'
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Csíkos takaró fonala',
      difficulty: 4,
      scenario: 'Nóra szürke és bordó fonalból horgol egy takarót. A szürke csíkok a teljes takaró **20%**-át teszik ki, és ehhez pontosan **3 gombolyag** szürke fonalra van szüksége.',
      question: 'Hány gombolyag **bordó** fonal kell a takaróhoz?',
      visual: {
        type: 'figure',
        width: 10,
        height: 3,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0.7],
              [2, 0.7],
              [2, 2.5],
              [0, 2.5]
            ],
            fill: '#94a3b8',
            stroke: '#334155',
            label: '20%'
          },
          {
            kind: 'polygon',
            points: [
              [2, 0.7],
              [10, 0.7],
              [10, 2.5],
              [2, 2.5]
            ],
            fill: '#fda4af',
            stroke: '#9f1239',
            label: '80%'
          },
          {
            kind: 'dim',
            from: [0, 0.7],
            to: [2, 0.7],
            text: '3 gombolyag',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [2, 0.7],
            to: [10, 0.7],
            text: '? gombolyag',
            offset: -0.45
          }
        ]
      },
      options: ['9 gombolyag', '12 gombolyag', '15 gombolyag', '16 gombolyag'],
      answer: '12 gombolyag',
      keywords: ['arány nem 1-hez', 'százalék–tört megfeleltetés'],
      solution: `A bordó rész a takaró $100\\% - 20\\% = 80\\%$-a.
Mivel a $80\\%$ pontosan $4$-szerese a $20\\%$-nak ($80 : 20 = 4$), bordó fonalból is $4$-szer annyi kell:
$$4 \\cdot 3 = \\mathbf{12}\\text{ gombolyag.}$$

*A 15 gombolyag az egész takaróhoz szükséges összes fonal ($3 + 12$), nem csak a bordó.*`
    }
  }
};
