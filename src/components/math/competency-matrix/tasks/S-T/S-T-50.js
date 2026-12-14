export default {
  id: 'S-T-50',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Tavaszi hőmérséklet — vonaldiagram',
      difficulty: 2,
      scenario: 'Egy hétig minden délben megmérték a levegő hőmérsékletét az iskola udvarán. Az adatokat a vonaldiagram mutatja.',
      question: 'Melyik napon volt a **legmelegebb**?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Hőmérséklet',
            color: '#ef4444',
            points: [
              {
                x: 'Hétfő',
                y: 15
              },
              {
                x: 'Kedd',
                y: 20
              },
              {
                x: 'Szerda',
                y: 25
              },
              {
                x: 'Csüt.',
                y: 20
              },
              {
                x: 'Péntek',
                y: 15
              }
            ]
          }
        ],
        yMin: 0,
        yMax: 30,
        yLabel: '°C'
      },
      options: ['Hétfőn', 'Kedden', 'Szerdán', 'Pénteken'],
      answer: 'Szerdán',
      keywords: ['vonaldiagram', 'legnagyobb érték', 'leolvasás'],
      solution: `A vonaldiagram legmagasabb pontja **Szerda** fölött van (**25 °C**).

Tehát **szerdán** volt a legmelegebb.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Éves átlaghőmérséklet',
      difficulty: 2,
      scenario: 'Egy város havi átlaghőmérsékletét vonaldiagram mutatja.',
      question: 'Melyik hónapban volt a **legmelegebb**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Hónap',
        yLabel: '°C',
        yMin: -5,
        yMax: 30,
        points: [
          {
            x: 'Jan',
            y: -2
          },
          {
            x: 'Feb',
            y: 0
          },
          {
            x: 'Már',
            y: 6
          },
          {
            x: 'Ápr',
            y: 12
          },
          {
            x: 'Máj',
            y: 17
          },
          {
            x: 'Jún',
            y: 22
          },
          {
            x: 'Júl',
            y: 25
          },
          {
            x: 'Aug',
            y: 24
          },
          {
            x: 'Szept',
            y: 18
          },
          {
            x: 'Okt',
            y: 12
          },
          {
            x: 'Nov',
            y: 5
          },
          {
            x: 'Dec',
            y: 1
          }
        ]
      },
      options: ['Június', 'Július', 'Augusztus', 'Szeptember'],
      answer: 'Július',
      keywords: ['vonaldiagram', 'maximum'],
      solution: `**A legmagasabb érték 25 °C, ez a júliusé.**

**A helyes válasz: Július.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Havi csapadék — vonaldiagram',
      difficulty: 3,
      scenario: 'A vonaldiagram egy meteorológiai állomáson mért havi csapadékmennyiséget mutatja májustól októberig (mm-ben).',
      question: 'Melyik két egymást követő hónap között volt a **legnagyobb csökkenés** a csapadékmennyiségben?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Csapadék',
            color: '#2563eb',
            points: [
              {
                x: 'Máj',
                y: 65
              },
              {
                x: 'Jún',
                y: 80
              },
              {
                x: 'Júl',
                y: 55
              },
              {
                x: 'Aug',
                y: 45
              },
              {
                x: 'Szept',
                y: 60
              },
              {
                x: 'Okt',
                y: 55
              }
            ]
          }
        ],
        xLabel: 'Hónap',
        yLabel: 'Csapadék (mm)',
        yMin: 0,
        yMax: 90
      },
      options: [
        'Május és június között',
        'Június és július között',
        'Július és augusztus között',
        'Szeptember és október között'
      ],
      answer: 'Június és július között',
      keywords: ['vonaldiagram', 'adatleolvasás', 'csökkenés'],
      solution: `Vizsgáljuk meg a csökkenő szakaszokat két egymást követő hónap között:

- **Június → július:** $80 - 55 = \\mathbf{25}$ mm csökkenés
- Július → augusztus: $55 - 45 = 10$ mm csökkenés
- Szeptember → október: $60 - 55 = 5$ mm csökkenés

(Május–június és augusztus–szeptember között növekedés volt.)

A legnagyobb csökkenés tehát **június és július között** történt.

*A május–június szakasz is meredek, de ott növekedett ($+15$ mm), nem csökkent a csapadék.*`
    }
  }
};
