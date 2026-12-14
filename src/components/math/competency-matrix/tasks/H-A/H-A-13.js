export default {
  id: 'H-A-13',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '2.1',
      title: 'Reggeli melegedés',
      difficulty: 2,
      scenario: 'Egy tavaszi délelőttön óránként megmérték a hőmérsékletet. A vonaldiagram 8 órától 11 óráig mutatja az adatokat.',
      question: 'Ha továbbra is **ugyanilyen ütemben** melegszik az idő, hány fok lesz **13 órakor**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Időpont',
        yLabel: 'Hőmérséklet (°C)',
        yMin: 0,
        yMax: 30,
        series: [
          {
            name: 'Hőmérséklet',
            color: '#ea580c',
            points: [
              {
                x: '8 óra',
                y: 11
              },
              {
                x: '9 óra',
                y: 14
              },
              {
                x: '10 óra',
                y: 17
              },
              {
                x: '11 óra',
                y: 20
              }
            ]
          }
        ]
      },
      options: ['23 °C', '25 °C', '26 °C', '29 °C'],
      answer: '26 °C',
      keywords: ['vonaldiagram', 'leolvasás', 'folytatás'],
      solution: `A grafikonról látszik, hogy minden órában **3 °C-kal** melegebb lesz (11 → 14 → 17 → 20).

Folytassuk 11 órától:
- 12 órakor: 20 + 3 = 23 °C
- 13 órakor: 23 + 3 = **26 °C**`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Százalékalap — 60% = 15',
      difficulty: 4,
      scenario: 'Egy osztály **60%-a** 15 tanuló.',
      question: 'Hány tanuló jár az osztályba?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: '60%',
            value: 60,
            color: '#ec4899'
          },
          {
            label: '40%',
            value: 40,
            color: '#2563eb'
          }
        ]
      },
      options: ['20', '25', '30', '35'],
      answer: '25',
      keywords: ['százalékalap'],
      solution: '60% = 15 → 1% = $0.25$. 100% = **25**.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '2.2',
      title: 'Egyenes egyenlete a grafikonról',
      difficulty: 5,
      scenario: 'Az ábrán egy lineáris függvény grafikonja látható. Az egyenes pontosan áthalad az $A(0; 5)$ és a $B(4; -1)$ rácspontokon.',
      question: 'Melyik hozzárendelési szabály tartozik ehhez a grafikonhoz?',
      visual: {
        type: 'coordinateGrid',
        xMin: -2,
        xMax: 6,
        yMin: -3,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: 0,
            y: 5,
            color: '#2563eb'
          },
          {
            label: 'B',
            x: 4,
            y: -1,
            color: '#2563eb'
          }
        ],
        lines: [
          {
            x1: -1,
            y1: 6.5,
            x2: 5.5,
            y2: -3.25,
            color: '#2563eb'
          }
        ]
      },
      options: ['y = −1,5x + 5', 'y = 1,5x + 5', 'y = −2x + 5', 'y = −1,5x − 1'],
      answer: 'y = −1,5x + 5',
      keywords: ['lineáris függvény', 'meredekség', 'tengelymetszet'],
      solution: `Az $y = ax + b$ egyenletben $b$ az $y$-tengelymetszet: mivel az egyenes átmegy az $A(0; 5)$ ponton, $b = 5$.

A meredekség a két pontból:
$$a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{-1 - 5}{4 - 0} = \\frac{-6}{4} = -1{,}5.$$

Így a hozzárendelési szabály: **$y = -1{,}5x + 5$**.

*A $+1{,}5$ meredekség emelkedő egyenest adna, pedig a grafikon jobbra haladva csökken.*`
    }
  }
};
