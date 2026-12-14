export default {
  id: 'A-T-18',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.5',
      title: 'Osztályterem ajtajának magassága',
      difficulty: 1,
      scenario: 'A 4. osztályosok a tanteremben található tárgyak méreteit becsülik meg.',
      question: 'Az alábbiak közül melyik lehet leginkább egy **osztályterem ajtajának** magassága?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 0.5],
              [4, 0.5],
              [4, 4.5],
              [2, 4.5]
            ],
            fill: '#fde68a',
            stroke: '#92400e',
            label: 'ajtó'
          },
          {
            kind: 'circle',
            c: [3.65, 2.3],
            r: 0.12,
            fill: '#78350f',
            stroke: '#78350f'
          },
          {
            kind: 'line',
            from: [4.6, 0.5],
            to: [4.6, 4.5],
            color: '#334155',
            width: 1.5
          },
          {
            kind: 'dim',
            from: [4.6, 0.5],
            to: [4.6, 4.5],
            text: '?',
            offset: -0.45
          }
        ]
      },
      options: ['20 cm', '2 m', '20 m', '2 km'],
      answer: '2 m',
      keywords: ['becslés', 'hosszúság', 'mértékegység'],
      solution: `Egy felnőtt ember magassága kicsit kevesebb, mint 2 méter, az ajtón pedig kényelmesen átfér.

- 20 cm egy vonalzó hossza, túl kicsi.
- 20 m egy magas ház magassága, túl nagy.

A helyes becslés tehát **2 m**.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Zászló szimmetriatengelye',
      difficulty: 2,
      scenario: 'Egy téglalap alakú zászlón három vízszintes, egyenlő szélességű sáv látható: piros–fehér–piros.',
      question: 'Hány tengelyes szimmetriatengelye van a zászló mintázatának?',
      visual: {
        type: 'rectangle',
        widthM: 9,
        heightM: 6,
        label: 'zászló',
        fill: '#f5b0b0',
        unit: 'cm'
      },
      options: ['0', '1', '2', '4'],
      answer: '2',
      keywords: ['szimmetria', 'tengely', 'zászló'],
      solution: `A piros–fehér–piros csíkozás **fent és lent egyforma**, ezért a zászló középvonalára (vízszintes tengely) tükrös.

A téglalap függőleges felezővonalára is tükrös (a sávok ott is egybeesnek).

Összesen: **2 szimmetriatengely**.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.1',
      title: 'Rombusz szimmetriatengelyei',
      difficulty: 2,
      scenario: 'Az ábrán egy olyan **rombusz** látható, amely nem négyzet (szögei nem derékszögek).',
      question: 'Hány szimmetriatengelye van ennek a rombusznak?',
      visual: {
        type: 'figure',
        width: 9,
        height: 5.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [4.5, 0.5],
              [8, 2.75],
              [4.5, 5],
              [1, 2.75]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          }
        ]
      },
      options: ['0', '1', '2', '4'],
      answer: '2',
      keywords: ['rombusz', 'tengelyes szimmetria', 'átló'],
      solution: `A rombusz **két átlójának egyenese** egy-egy szimmetriatengely, mert az átlók merőlegesen felezik egymást és felezik a szögeket.

Oldalfelező merőlegesei csak a négyzetnek lennének szimmetriatengelyei, így a nem négyzet rombusznak pontosan **2** szimmetriatengelye van.`
    }
  }
};
