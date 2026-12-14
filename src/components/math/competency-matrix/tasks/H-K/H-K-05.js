export default {
  id: 'H-K-05',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '3.1',
      title: 'Két kerékpáros találkozása',
      difficulty: 5,
      scenario: 'Peti és Sári ugyanazon a **30 km-es** kerékpárúton tekernek **egymás felé**. A grafikon megmutatja, hány kilométerre vannak a rajttól az indulás után.',
      question: 'Hány **perc** múlva találkoznak, és hány **kilométerre** a rajttól?',
      visual: {
        type: 'lineChart',
        xLabel: 'Idő (perc)',
        yLabel: 'Távolság a rajttól (km)',
        yMin: 0,
        yMax: 30,
        series: [
          {
            name: 'Peti',
            color: '#2563eb',
            points: [
              {
                x: '0',
                y: 0
              },
              {
                x: '10',
                y: 5
              },
              {
                x: '20',
                y: 10
              },
              {
                x: '30',
                y: 15
              }
            ]
          },
          {
            name: 'Sári',
            color: '#ef4444',
            points: [
              {
                x: '0',
                y: 30
              },
              {
                x: '10',
                y: 20
              },
              {
                x: '20',
                y: 10
              },
              {
                x: '30',
                y: 0
              }
            ]
          }
        ]
      },
      options: [
        '10 perc múlva, 10 km-re',
        '15 perc múlva, 15 km-re',
        '20 perc múlva, 10 km-re',
        '30 perc múlva, 15 km-re'
      ],
      answer: '20 perc múlva, 10 km-re',
      keywords: ['vonaldiagram', 'metszéspont', 'találkozás'],
      solution: `A két kerékpáros akkor találkozik, amikor **ugyanabban az időpontban ugyanannyi kilométerre** vannak a rajttól — vagyis ahol a két vonal metszi egymást.

A grafikonon a kék és a piros vonal a **20 percnél** találkozik, pontosan **10 km** magasságban.

*Vigyázz: nem félúton (15 km-nél) találkoznak, mert Sári gyorsabban teker, mint Peti!*`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '3.1',
      title: 'Két vonat találkozása',
      difficulty: 6,
      scenario: 'Két vonat egymás felé halad ugyanazon a pályán (A és B város között 300 km a távolság). A grafikon mindkét vonat helyét mutatja az idő függvényében.',
      question: 'Körülbelül **hány óránál** találkoznak a vonatok?',
      visual: {
        type: 'lineChart',
        xLabel: 'Idő (óra)',
        yLabel: 'Hely (km)',
        yMin: 0,
        yMax: 300,
        series: [
          {
            name: 'Kék vonat (A-ból indul)',
            color: '#2563eb',
            points: [
              {
                x: '0',
                y: 0
              },
              {
                x: '1',
                y: 60
              },
              {
                x: '2',
                y: 120
              },
              {
                x: '3',
                y: 180
              },
              {
                x: '4',
                y: 240
              }
            ]
          },
          {
            name: 'Piros vonat (B-ből indul)',
            color: '#ef4444',
            points: [
              {
                x: '0',
                y: 300
              },
              {
                x: '1',
                y: 240
              },
              {
                x: '2',
                y: 180
              },
              {
                x: '3',
                y: 120
              },
              {
                x: '4',
                y: 60
              }
            ]
          }
        ]
      },
      options: ['2 óra', '2,5 óra', '3 óra', '3,5 óra'],
      answer: '2,5 óra',
      keywords: ['grafikon', 'metszéspont', 'vonat'],
      solution: `**Metszéspont keresése:**

A kék vonat: $y = 60t$. A piros vonat: $y = 300 - 60t$.

Találkozás: $60t = 300 - 60t \\Rightarrow 120t = 300 \\Rightarrow t = \\mathbf{2{,}5}$ óra.

Ekkor mindkét vonat a 150 km-es pontnál van.`
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '3.1',
      title: 'Két kerékpáros találkozása',
      difficulty: 6,
      scenario: 'Két település, A és B **38 km**-re van egymástól. Marci **8:00-kor** indul A-ból B felé állandó **16 km/h** sebességgel. Nándi **8:30-kor** indul B-ből A felé állandó **24 km/h** sebességgel. A grafikon az A településtől mért távolságukat mutatja.',
      question: 'Hány órakor találkoznak az úton?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Marci',
            color: '#2563eb',
            points: [
              {
                x: '8:00',
                y: 0
              },
              {
                x: '8:30',
                y: 8
              },
              {
                x: '9:00',
                y: 16
              },
              {
                x: '9:30',
                y: 24
              },
              {
                x: '10:00',
                y: 32
              }
            ]
          },
          {
            name: 'Nándi',
            color: '#ef4444',
            points: [
              {
                x: '8:00',
                y: 38
              },
              {
                x: '8:30',
                y: 38
              },
              {
                x: '9:00',
                y: 26
              },
              {
                x: '9:30',
                y: 14
              },
              {
                x: '10:00',
                y: 2
              }
            ]
          }
        ],
        xLabel: 'Időpont',
        yLabel: 'Távolság A-tól (km)',
        yMin: 0,
        yMax: 40
      },
      options: ['8:57', '9:15', '9:20', '9:30'],
      answer: '9:15',
      keywords: ['mozgásgrafikon', 'lineáris összefüggés', 'találkozás'],
      solution: `**1. Marci előnye 8:30-ig:**
Fél óra ($0{,}5\\text{ h}$) alatt Marci $0{,}5 \\cdot 16 = 8\\text{ km}$-t tesz meg.

**2. Hátralévő távolság 8:30-kor:**
$$38 - 8 = 30\\text{ km}.$$

**3. Közeledési sebesség és találkozási idő:**
Egymással szemben haladva a sebességek összeadódnak: $16 + 24 = 40\\text{ km/h}$.
$$t = \\frac{30}{40} = 0{,}75\\text{ óra} = 45\\text{ perc}.$$

8:30-hoz 45 percet adva pontosan **9:15-kor** találkoznak (20 km-re A-tól).

*A 8:57 ($38 : 40 = 0{,}95\\text{ h} = 57\\text{ perc}$) akkor adódik, ha elfelejtjük, hogy Nándi fél órával később indult.*`
    }
  }
};
