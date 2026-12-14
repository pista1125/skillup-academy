export default {
  id: 'A-T-34',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.2',
      title: 'Tükörtengelyek a H betűn',
      difficulty: 2,
      scenario: 'Az ábrán egy szabályos, egyenes vonalakból rajzolt nagy **H** betű látható.',
      question: 'Hány **tükörtengelye** (szimmetriatengelye) van ennek a H betűnek?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.5, 0.5],
              [2.1, 0.5],
              [2.1, 4.5],
              [1.5, 4.5]
            ],
            fill: '#1e40af',
            stroke: '#1e3a8a'
          },
          {
            kind: 'polygon',
            points: [
              [3.9, 0.5],
              [4.5, 0.5],
              [4.5, 4.5],
              [3.9, 4.5]
            ],
            fill: '#1e40af',
            stroke: '#1e3a8a'
          },
          {
            kind: 'polygon',
            points: [
              [2.1, 2.2],
              [3.9, 2.2],
              [3.9, 2.8],
              [2.1, 2.8]
            ],
            fill: '#1e40af',
            stroke: '#1e3a8a'
          }
        ]
      },
      options: ['0 db', '1 db', '2 db', '4 db'],
      answer: '2 db',
      keywords: ['szimmetriatengely', 'tükörtengely'],
      solution: `A **H** betűt kétféleképpen hajthatjuk félbe úgy, hogy a két fele pontosan fedje egymást:

1. középen **függőlegesen**,
2. középen **vízszintesen**.

Összesen tehát **2 db** tükörtengelye van.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Szimmetriatengely — betű',
      difficulty: 2,
      scenario: 'A **H** betűnek szimmetriatengelyeit vizsgáljuk.',
      question: 'Hány **szimmetriatengelye** van a H betűnek (a nagybetűs tipográfia szerint)?',
      visual: {
        type: 'mirrorChoice',
        letter: 'H',
        axis: 'both',
        options: ['H', 'H', 'H', 'H']
      },
      options: ['0', '1', '2', '3'],
      answer: '2',
      keywords: ['szimmetria', 'tengely'],
      solution: 'A **H** betűnek függőleges és vízszintes szimmetriatengelye is van → **2 tengely**.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.2',
      title: 'Középpontosan szimmetrikus síkidom',
      difficulty: 2,
      scenario: 'Az ábrán négy jól ismert síkidom látható: egy egyenlő szárú háromszög, egy deltoid, egy paralelogramma és egy szabályos ötszög.',
      question: 'Melyik síkidom **középpontosan szimmetrikus** a négy közül?',
      visual: {
        type: 'figure',
        width: 12,
        height: 3.4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.8],
              [2.5, 0.8],
              [1.5, 2.7]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [1.5, 0.3],
            text: 'Háromszög',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [4.5, 2.8],
              [5.4, 1.9],
              [4.5, 0.7],
              [3.6, 1.9]
            ],
            fill: '#fef3c7',
            stroke: '#b45309'
          },
          {
            kind: 'text',
            at: [4.5, 0.3],
            text: 'Deltoid',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [6.4, 0.9],
              [8.3, 0.9],
              [8.9, 2.6],
              [7, 2.6]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'text',
            at: [7.6, 0.3],
            text: 'Paralelogramma',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [10.6, 2.8],
              [11.6, 2.05],
              [11.2, 0.9],
              [10, 0.9],
              [9.6, 2.05]
            ],
            fill: '#fce7f3',
            stroke: '#be185d'
          },
          {
            kind: 'text',
            at: [10.6, 0.3],
            text: 'Szab. ötszög',
            size: 11
          }
        ]
      },
      options: ['Paralelogramma', 'Egyenlő szárú háromszög', 'Deltoid', 'Szabályos ötszög'],
      answer: 'Paralelogramma',
      keywords: ['középpontos szimmetria', 'paralelogramma', 'síkidomok'],
      solution: `Egy síkidom akkor középpontosan szimmetrikus, ha $180^\\circ$-os elforgatással önmagába vihető.

- A **paralelogramma** az átlói metszéspontjára középpontosan szimmetrikus (180°-kal elforgatva fedi önmagát).
- A háromszögnek és a szabályos ötszögnek páratlan oldalszáma van, ezért nem középpontosan szimmetrikusak.
- Az általános deltoidnak csak tengelyes szimmetriája van (a 180°-os elforgatás „fejre állítja”).`
    }
  }
};
