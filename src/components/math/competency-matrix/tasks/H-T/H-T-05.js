export default {
  id: 'H-T-05',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Biciklitúra a tóparton',
      difficulty: 2,
      scenario: 'A vonaldiagram azt mutatja, hány kilométert tekert le egy család a délelőtti túrán.',
      question: 'Hány kilométert tettek meg **11:00 óráig**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Óra',
        yLabel: 'km',
        yMin: 0,
        yMax: 25,
        series: [
          {
            name: 'Út',
            color: '#16a34a',
            points: [
              {
                x: '8:00',
                y: 0
              },
              {
                x: '9:00',
                y: 6
              },
              {
                x: '10:00',
                y: 12
              },
              {
                x: '11:00',
                y: 18
              },
              {
                x: '12:00',
                y: 24
              }
            ]
          }
        ]
      },
      options: ['6 km', '12 km', '18 km', '24 km'],
      answer: '18 km',
      keywords: ['vonaldiagram', 'távolság', 'leolvasás'],
      solution: `Minden órában 6 km-rel haladnak tovább: 9:00-kor 6 km, 10:00-kor 12 km, **11:00-kor 18 km**.

A 11:00 fölötti pont **18 km**-nél van.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Kerékpáros túra távolsága',
      difficulty: 2,
      scenario: 'A vonaldiagram egy kerékpáros csapat megtett távolságát mutatja az óra függvényében.',
      question: 'Hány kilométert tettek meg **3 óra** alatt?',
      visual: {
        type: 'lineChart',
        xLabel: 'Idő (óra)',
        yLabel: 'Távolság (km)',
        yMin: 0,
        yMax: 80,
        series: [
          {
            name: 'Távolság',
            color: '#2563eb',
            points: [
              {
                x: '0',
                y: 0
              },
              {
                x: '1',
                y: 15
              },
              {
                x: '2',
                y: 30
              },
              {
                x: '3',
                y: 45
              },
              {
                x: '4',
                y: 60
              },
              {
                x: '5',
                y: 75
              }
            ]
          }
        ]
      },
      options: ['30 km', '40 km', '45 km', '60 km'],
      answer: '45 km',
      keywords: ['vonaldiagram', 'adatleolvasás'],
      solution: `**Leolvasás:**

Az $x = 3$ óra helyen a grafikon értéke **45 km**.

**A helyes válasz: 45 km.**`
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Elektromos roller haladása',
      difficulty: 2,
      scenario: 'A vonaldiagram egy egyenletes sebességgel haladó elektromos roller megtett útját mutatja az idő függvényében.',
      question: 'Hány kilométert tesz meg a roller **1 óra** (60 perc) alatt, ha végig ugyanebben a tempóban halad?',
      visual: {
        type: 'lineChart',
        xLabel: 'Idő (perc)',
        yLabel: 'Megtett út (km)',
        yMin: 0,
        yMax: 20,
        series: [
          {
            name: 'Megtett út',
            color: '#0891b2',
            points: [
              {
                x: '0',
                y: 0
              },
              {
                x: '15',
                y: 5
              },
              {
                x: '30',
                y: 10
              },
              {
                x: '45',
                y: 15
              }
            ]
          }
        ]
      },
      options: ['18 km', '20 km', '25 km', '30 km'],
      answer: '20 km',
      keywords: ['vonaldiagram', 'egyenes arányosság', 'sebesség'],
      solution: `A grafikonról leolvasható, hogy **15 perc** alatt **5 km**-t tesz meg a roller (30 perc alatt 10 km-t).

Egy óra $60\\text{ perc} = 4 \\cdot 15\\text{ perc}$, ezért:
$$4 \\cdot 5 = \\mathbf{20\\text{ km}}$$

*A 15 km csak a 45 perc alatti út, a 30 km pedig a 30 perc összekeveréséből adódhat.*`
    }
  }
};
