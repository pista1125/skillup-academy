export default {
  id: 'A-A-26',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'Szalvétahajtogatás',
      difficulty: 4,
      scenario: 'Egy **téglalap** alakú (nem négyzet) szalvétát egy egyenes mentén félbehajtunk úgy, hogy a két fele pontosan fedje egymást.',
      question: 'Hányféle ilyen hajtásvonal van?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.5],
              [7.5, 0.5],
              [7.5, 4.5],
              [0.5, 4.5]
            ],
            fill: '#e0f2fe',
            stroke: '#0369a1'
          }
        ]
      },
      options: ['1', '2', '4', 'végtelen sok'],
      answer: '2',
      keywords: ['szimmetriatengely', 'téglalap'],
      solution: `A téglalap félbehajtható:

- hosszában középen,
- keresztben középen.

Az **átló mentén nem**: ha kipróbálod, a két háromszög nem fedi egymást, mert a téglalap oldalai nem egyforma hosszúak.

Tehát **2** hajtásvonal van. (A négyzetnek 4 lenne.)`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'Téglalap szimmetriatengelyei',
      difficulty: 3,
      scenario: 'Egy **téglalapról** (nem négyzet) vizsgáljuk a szimmetriatengelyeket.',
      question: 'Hány szimmetriatengelye van?',
      visual: {
        type: 'rectangle',
        widthM: 8,
        heightM: 4,
        label: 'téglalap',
        fill: '#b0d8ff',
        unit: 'cm'
      },
      options: ['0', '1', '2', '4'],
      answer: '2',
      keywords: ['szimmetria'],
      solution: 'A téglalapnak **2** szimmetriatengelye van: a két oldalfelező merőleges.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.2',
      title: 'Pontosan két szimmetriatengely',
      difficulty: 4,
      scenario: 'A négyszögek egy részének pontosan **két** szimmetriatengelye van (a négyzetnek például négy van).',
      question: 'Melyik két négyszögnek van **pontosan két** szimmetriatengelye?',
      options: [
        'a téglalapnak és a rombusznak',
        'a négyzetnek és a téglalapnak',
        'a paralelogrammának és a rombusznak',
        'a deltoidnak és a téglalapnak'
      ],
      answer: 'a téglalapnak és a rombusznak',
      keywords: ['szimmetriatengely', 'négyszögek'],
      solution: `- **téglalap** (nem négyzet): a két oldalfelező merőleges → 2 tengely,
- **rombusz** (nem négyzet): a két átló → 2 tengely,
- négyzet: 4; deltoid: 1; általános paralelogramma: 0.

Tehát a **téglalapnak és a rombusznak**.`
    }
  }
};
