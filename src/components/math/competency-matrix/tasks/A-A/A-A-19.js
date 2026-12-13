export default {
  id: 'A-A-19',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '2.4',
      title: 'Mit látunk elölről?',
      difficulty: 5,
      scenario: 'Márk kockákból építményt rakott. Elölről nézve (a nyíl irányából) minden oszlopnak csak a legmagasabb részét látjuk.',
      question: 'Hány kis négyzetet látunk, ha az építményt **elölről** nézzük?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 1],
          [1, 3]
        ]
      },
      options: ['4', '5', '6', '7'],
      answer: '5',
      keywords: ['nézet', 'test ábrázolása', 'kocka'],
      solution: `Elölről nézve a bal és a jobb oszlopsort látjuk, a magasabbik takarja a mögötte lévőt.

- bal oldalon: hátul 2, elöl 1 kocka magas → **2** négyzet látszik,
- jobb oldalon: hátul 1, elöl 3 kocka magas → **3** négyzet látszik.

Összesen 2 + 3 = **5 négyzet**.

*A 7 az összes kocka száma — de ezek közül néhány takarásban van.*`
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '2.4',
      title: 'Építőkockák — oldalnézet',
      difficulty: 4,
      scenario: 'Egy asztalon **5 egyforma kocka** áll: lent 3 kocka egymás mellett, rajtuk felül 2 kocka egymás mellett (a bal oldali két alsó kockán).',
      question: 'Hány kis négyzetet látunk **oldalnézetből** (elölről)?',
      visual: {
        type: 'comparison',
        shapes: [
          {
            label: 'elől',
            kind: '3 alsó + 2 felső lépcsős'
          }
        ]
      },
      options: ['3', '4', '5', '6'],
      answer: '5',
      keywords: ['nézet', 'térbeli'],
      solution: `Oldalnézetből minden kocka **egy** négyzetnek látszik, kivéve ha valamelyik teljesen takarja egy másikat.

Itt minden kocka különböző pozícióban van (lépcsős alakzat), ezért **mind az 5** kocka látszik oldalról: **5** négyzet.`
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '2.4',
      title: 'Elölnézet az alaprajzból',
      difficulty: 6,
      scenario: 'Egy kockákból épített test alaprajzán minden mezőben az látható, hány kocka áll ott egymáson. Egy kocka éle **2 cm**.',
      question: 'Mekkora a test **elölnézetének** területe?',
      visual: {
        type: 'figure',
        width: 5,
        height: 4.6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1.2],
              [2, 1.2],
              [2, 2.2],
              [1, 2.2]
            ],
            fill: 'none'
          },
          {
            kind: 'polygon',
            points: [
              [2, 1.2],
              [3, 1.2],
              [3, 2.2],
              [2, 2.2]
            ],
            fill: '#dbeafe'
          },
          {
            kind: 'polygon',
            points: [
              [3, 1.2],
              [4, 1.2],
              [4, 2.2],
              [3, 2.2]
            ],
            fill: '#dbeafe'
          },
          {
            kind: 'polygon',
            points: [
              [1, 2.2],
              [2, 2.2],
              [2, 3.2],
              [1, 3.2]
            ],
            fill: '#dbeafe'
          },
          {
            kind: 'polygon',
            points: [
              [2, 2.2],
              [3, 2.2],
              [3, 3.2],
              [2, 3.2]
            ],
            fill: '#dbeafe'
          },
          {
            kind: 'polygon',
            points: [
              [3, 2.2],
              [4, 2.2],
              [4, 3.2],
              [3, 3.2]
            ],
            fill: '#dbeafe'
          },
          {
            kind: 'polygon',
            points: [
              [1, 3.2],
              [2, 3.2],
              [2, 4.2],
              [1, 4.2]
            ],
            fill: '#dbeafe'
          },
          {
            kind: 'polygon',
            points: [
              [2, 3.2],
              [3, 3.2],
              [3, 4.2],
              [2, 4.2]
            ],
            fill: '#dbeafe'
          },
          {
            kind: 'polygon',
            points: [
              [3, 3.2],
              [4, 3.2],
              [4, 4.2],
              [3, 4.2]
            ],
            fill: 'none'
          },
          {
            kind: 'text',
            at: [2.5, 1.7],
            text: '1'
          },
          {
            kind: 'text',
            at: [3.5, 1.7],
            text: '2'
          },
          {
            kind: 'text',
            at: [1.5, 2.7],
            text: '3'
          },
          {
            kind: 'text',
            at: [2.5, 2.7],
            text: '1'
          },
          {
            kind: 'text',
            at: [3.5, 2.7],
            text: '1'
          },
          {
            kind: 'text',
            at: [1.5, 3.7],
            text: '1'
          },
          {
            kind: 'text',
            at: [2.5, 3.7],
            text: '2'
          },
          {
            kind: 'text',
            at: [2.5, 0.5],
            text: '▲ ELÖL',
            size: 12,
            color: '#475569'
          }
        ]
      },
      options: ['14 cm²', '28 cm²', '36 cm²', '44 cm²'],
      answer: '28 cm²',
      keywords: ['nézet', 'alaprajz', 'test ábrázolása'],
      solution: `Elölről minden **oszlopban** (balról jobbra) a legmagasabb kockarakás látszik:

- bal oszlop: $\\max(1; 3; 0) = 3$,
- középső: $\\max(2; 1; 1) = 2$,
- jobb: $\\max(0; 1; 2) = 2$.

Az elölnézet $3 + 2 + 2 = 7$ négyzet. Egy négyzet $2 \\cdot 2 = 4$ cm², így $7 \\cdot 4 = \\mathbf{28}$ cm².

*A 44 cm² az összes kocka (11 db) egy-egy lapja lenne.*`
    }
  }
};
