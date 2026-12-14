export default {
  id: 'A-T-44',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.1',
      title: 'Négyzet tükörtengelyei',
      difficulty: 2,
      scenario: 'A képen egy **4 cm** oldalú négyzet látható.',
      question: 'Hány **tükörtengelye** (szimmetriatengelye) van egy négyzetnek?',
      visual: {
        type: 'rectangle',
        widthM: 4,
        heightM: 4,
        label: 'négyzet',
        fill: '#fde68a',
        unit: 'cm'
      },
      options: ['1 db', '2 db', '4 db', '8 db'],
      answer: '4 db',
      keywords: ['négyzet', 'szimmetriatengely', 'tükörtengely'],
      solution: `A négyzetet 4 egyenes mentén hajthatjuk félbe pontos fedéssel:

- 1 függőleges és 1 vízszintes középvonal (2 db),
- a 2 átlója (2 db).

Összesen **4 db** tükörtengelye van.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.2',
      title: 'Szabályos hatszög szimmetriái',
      difficulty: 3,
      scenario: 'Egy szabályos hatszögnek több szimmetriatengelye van.',
      question: 'Hány **szimmetriatengelye** van egy szabályos hatszögnek?',
      visual: {
        type: 'formula',
        text: 'szabályos hatszög'
      },
      options: ['3', '4', '6', '12'],
      answer: '6',
      keywords: ['szimmetria', 'szabályos sokszög'],
      solution: 'Egy szabályos $n$-szögnek **$n$ szimmetriatengelye** van. Hatszögnél: $\\mathbf{6}$.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.1',
      title: 'Szabályos nyolcszög szimmetriatengelyei',
      difficulty: 2,
      scenario: 'A közlekedési STOP tábla szabályos nyolcszög alakú.',
      question: 'Hány szimmetriatengelye van egy szabályos nyolcszögnek?',
      visual: {
        type: 'figure',
        width: 7,
        height: 5.4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2.7, 0.7],
              [4.3, 0.7],
              [5.4, 1.8],
              [5.4, 3.4],
              [4.3, 4.5],
              [2.7, 4.5],
              [1.6, 3.4],
              [1.6, 1.8]
            ],
            fill: '#fecaca',
            stroke: '#b91c1c'
          }
        ]
      },
      options: ['4', '6', '8', '16'],
      answer: '8',
      keywords: ['tengelyes szimmetria', 'szabályos sokszög', 'nyolcszög'],
      solution: `Minden $n$ oldalú szabályos sokszögnek pontosan **$n$ darab** szimmetriatengelye van.

A szabályos nyolcszögnél ez **8** szimmetriatengely:
- 4 tengely a szemközti csúcsokat köti össze,
- 4 tengely pedig a szemközti oldalak felezőpontjain halad át.`
    }
  }
};
