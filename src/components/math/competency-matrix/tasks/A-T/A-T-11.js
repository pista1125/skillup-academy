export default {
  id: 'A-T-11',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '1.1',
      title: 'Kocka élei szívószálból',
      difficulty: 2,
      scenario: 'Dóri szívószálakból és gyurmagolyókból egy **kocka** vázát építi meg. Minden élhez 1 szívószálat használ.',
      question: 'Hány **éle** van egy kockának, vagyis hány szívószál kell hozzá?',
      visual: {
        type: 'box3d',
        box: {
          l: 3,
          w: 3,
          h: 3
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['6 db', '8 db', '10 db', '12 db'],
      answer: '12 db',
      keywords: ['kocka', 'él', 'testek'],
      solution: `A kockának:
- alul **4** éle,
- felül **4** éle,
- oldalt pedig **4** álló éle van.

Összesen 4 + 4 + 4 = **12 éle** van, tehát **12 db** szívószál kell.`
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Parketta mintázat',
      difficulty: 3,
      scenario: 'Egy szoba padlóján **3 × 5**-ös rácsmintázatú parketta van. A **satírozott** csempék jelzik a sötétebb mintát.',
      question: 'Hány **sötét** csempe van a padlón a rajz szerint?',
      visual: {
        type: 'grid',
        w: 5,
        h: 3,
        shadedCells: [
          [0, 0],
          [2, 0],
          [4, 0],
          [1, 1],
          [3, 1],
          [0, 2],
          [2, 2],
          [4, 2]
        ]
      },
      options: ['6', '7', '8', '9'],
      answer: '8',
      keywords: ['rács', 'parketta', 'számlálás'],
      solution: `**Lépések:**

1. Alsó sor: 3 sötét csempe.
2. Középső sor: 2 sötét csempe.
3. Felső sor: 3 sötét csempe.
4. Összesen: $3 + 2 + 3 = \\mathbf{8}$ csempe.`
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Egységkockákból épített test',
      difficulty: 3,
      scenario: 'Az ábrán látható testet azonos méretű egységkockákból ragasztották össze. Minden feljebb lévő kocka alatt van kocka (nincs rejtett üreg).',
      question: 'Összesen hány egységkockából áll az építmény?',
      visual: {
        type: 'cubeStack',
        heights: [
          [3, 2, 1],
          [1, 2, 0]
        ],
        front: true
      },
      options: ['7', '8', '9', '10'],
      answer: '9',
      keywords: ['kockaépítmény', 'térlátás', 'összeszámlálás'],
      solution: `Számoljuk össze a kockákat oszloponként (hátulról előre):
- **hátsó sor:** $3 + 2 + 1 = 6$ kocka,
- **első sor:** $1 + 2 + 0 = 3$ kocka.

Összesen: $6 + 3 = \\mathbf{9}$ egységkocka.`
    }
  }
};
