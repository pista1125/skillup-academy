export default {
  id: 'A-T-28',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.6',
      title: 'Szőnyeg területe a rácson',
      difficulty: 2,
      scenario: 'Misi négyzethálós lapra rajzolta le a zöld mintás szőnyeget.',
      question: 'Hány kis négyzetet fed le a zöld szőnyeg?',
      visual: {
        type: 'grid',
        w: 7,
        h: 5,
        shadedCells: [
          [1, 1],
          [2, 1],
          [3, 1],
          [4, 1],
          [1, 2],
          [2, 2],
          [3, 2],
          [4, 2],
          [5, 2],
          [2, 3],
          [3, 3],
          [4, 3]
        ]
      },
      options: ['10 db', '11 db', '12 db', '14 db'],
      answer: '12 db',
      keywords: ['terület', 'négyzetháló', 'számlálás'],
      solution: `Számoljuk meg soronként a zöld négyzeteket!

- felső zöld sor: 4 db
- középső zöld sor: 5 db
- alsó zöld sor: 3 db

Összesen: 4 + 5 + 3 = **12 db** kis négyzet.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.3',
      title: 'Rácsos terület — parketta',
      difficulty: 2,
      scenario: 'Egy **5 × 4**-es parkettán a beszínezett mezők jelölik a szőnyeg helyét.',
      question: 'Hány **rácsegységnyi** a szőnyeg területe?',
      visual: {
        type: 'grid',
        w: 5,
        h: 4,
        shadedCells: [
          [1, 1],
          [2, 1],
          [3, 1],
          [1, 2],
          [2, 2],
          [3, 2]
        ]
      },
      options: ['4', '5', '6', '8'],
      answer: '6',
      keywords: ['terület', 'rács'],
      solution: 'A beszínezett mezők száma: **6**. Ez a szőnyeg területe rácsegységben.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Kerek szökőkút kerülete',
      difficulty: 2,
      scenario: 'Egy park közepén lévő kör alakú szökőkút sugara **5 m**. A szökőkút peremét körben díszkővel szegélyezik.',
      question: 'Milyen hosszú a szökőkút kerülete? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        shapes: [
          {
            kind: 'circle',
            c: [4, 3],
            r: 2.3,
            fill: '#bae6fd',
            stroke: '#0284c7'
          },
          {
            kind: 'point',
            at: [4, 3],
            color: '#0f172a'
          },
          {
            kind: 'line',
            from: [4, 3],
            to: [6.3, 3],
            color: '#dc2626',
            width: 2.5
          },
          {
            kind: 'dim',
            from: [4, 3],
            to: [6.3, 3],
            text: 'r = 5 m',
            offset: 0.45
          }
        ]
      },
      options: ['15,7 m', '31,4 m', '62,8 m', '78,5 m'],
      answer: '31,4 m',
      keywords: ['kör', 'kerület', 'sugár'],
      solution: `A kör kerülete: $K = 2 \\cdot r \\cdot \\pi$.

Behelyettesítve ($r = 5$ m, $\\pi \\approx 3{,}14$):

$K \\approx 2 \\cdot 5 \\cdot 3{,}14 = 10 \\cdot 3{,}14 = \\mathbf{31{,}4}$ m.

*A 15,7 m-nél elmaradt a 2-vel való szorzás, a 78,5 m² pedig a kör területe lenne.*`
    }
  }
};
