export default {
  id: 'A-A-13',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '2.2',
      title: 'Négyzet alakú zsebkendő',
      difficulty: 3,
      scenario: 'Egy négyzet alakú zsebkendőt úgy szeretnénk egyetlen egyenes mentén félbehajtani, hogy a két fele pontosan fedje egymást.',
      question: 'Hány ilyen hajtásvonal (szimmetriatengely) van?',
      visual: {
        type: 'figure',
        width: 5,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.5],
              [4.5, 0.5],
              [4.5, 4.5],
              [0.5, 4.5]
            ],
            fill: '#fce7f3',
            stroke: '#9d174d'
          }
        ]
      },
      options: ['1', '2', '4', '8'],
      answer: '4',
      keywords: ['szimmetriatengely', 'négyzet'],
      solution: `A négyzetet félbehajthatjuk:

- függőlegesen (1),
- vízszintesen (2),
- az egyik átló mentén (3),
- a másik átló mentén (4).

Összesen **4** szimmetriatengelye van.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Szoborcsoport — szimmetria',
      difficulty: 4,
      scenario: 'Egy négyzet alakú parkban **négy egyforma szobor** áll: a négyzet négy **oldalfelező** pontjában.',
      question: 'Hány **szimmetriatengelye** van a szoborcsoport elrendezésének?',
      visual: {
        type: 'grid',
        w: 5,
        h: 5,
        shadedCells: [
          [2, 0],
          [0, 2],
          [4, 2],
          [2, 4]
        ]
      },
      options: ['2', '4', '6', '8'],
      answer: '4',
      keywords: ['szimmetria', 'tengely', 'forgás'],
      solution: `A négyzet oldalfelezőin elhelyezett 4 pont mintázata megőrzi a négyzet szimmetriáit, amelyekre a **pontok is önmagukba tükröződnek**:

- A négyzet **két átlója** (a pontok csak páronként cserélnek helyet)
- A négyzet **két középvonala** (függőleges és vízszintes tengely) — ezek **fixen tartják** a pontokat.

Összesen: **4 szimmetriatengely**.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'Forgó hatszög',
      difficulty: 4,
      scenario: 'Egy szabályos hatszög alakú csavaranyát a középpontja körül forgatunk.',
      question: 'Legalább hány fokos elforgatás után kerül először fedésbe önmagával (a 0°-ot nem számítva)?',
      visual: {
        type: 'figure',
        width: 8,
        height: 7,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [7, 3.5],
              [5.5, 6.098],
              [2.5, 6.098],
              [1, 3.5],
              [2.5, 0.902],
              [5.5, 0.902]
            ],
            fill: '#e2e8f0',
            stroke: '#334155'
          },
          {
            kind: 'circle',
            c: [4, 3.5],
            r: 1.2,
            fill: '#ffffff',
            stroke: '#334155'
          },
          {
            kind: 'point',
            at: [4, 3.5],
            color: '#0f172a'
          }
        ]
      },
      options: ['30°', '60°', '90°', '120°'],
      answer: '60°',
      keywords: ['forgásszimmetria', 'szabályos sokszög'],
      solution: `A szabályos hatszög 6 egyforma részre osztja a teljes kört:
$360° : 6 = \\mathbf{60°}$.

Ennyi forgatás után minden csúcs a szomszédja helyére kerül.`
    }
  }
};
