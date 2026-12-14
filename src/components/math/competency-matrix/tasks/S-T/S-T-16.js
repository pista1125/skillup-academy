export default {
  id: 'S-T-16',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Heti esőmérés',
      difficulty: 2,
      scenario: 'Egy iskola udvarán hétfőtől péntekig minden nap megmérték, hány milliméter eső esett.',
      question: 'Melyik napon esett a **legtöbb** eső, és mennyi?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'Csapadék (mm)',
        yMin: 0,
        yMax: 10,
        series: [
          {
            name: 'Csapadék',
            color: '#2563eb',
            points: [
              {
                x: 'Hétfő',
                y: 4
              },
              {
                x: 'Kedd',
                y: 0
              },
              {
                x: 'Szerda',
                y: 8
              },
              {
                x: 'Csütörtök',
                y: 6
              },
              {
                x: 'Péntek',
                y: 2
              }
            ]
          }
        ]
      },
      options: ['Hétfőn, 4 mm', 'Szerdán, 8 mm', 'Csütörtökön, 6 mm', 'Pénteken, 2 mm'],
      answer: 'Szerdán, 8 mm',
      keywords: ['vonaldiagram', 'maximum', 'leolvasás'],
      solution: `A vonaldiagram legmagasabb pontja **szerdán** van, a 8-as értéknél.

Tehát **szerdán** esett a legtöbb eső, **8 mm**.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Heti csapadék — vonaldiagram',
      difficulty: 2,
      scenario: 'Egy héten át minden nap mérték a lehullott csapadékot milliméterben.',
      question: 'Melyik nap volt a **legtöbb** csapadék?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'Csapadék (mm)',
        yMin: 0,
        yMax: 20,
        points: [
          {
            x: 'Hétfő',
            y: 5
          },
          {
            x: 'Kedd',
            y: 12
          },
          {
            x: 'Szerda',
            y: 8
          },
          {
            x: 'Csütörtök',
            y: 15
          },
          {
            x: 'Péntek',
            y: 3
          },
          {
            x: 'Szombat',
            y: 0
          },
          {
            x: 'Vasárnap',
            y: 7
          }
        ]
      },
      options: ['Kedd', 'Szerda', 'Csütörtök', 'Vasárnap'],
      answer: 'Csütörtök',
      keywords: ['vonaldiagram', 'maximum'],
      solution: `**Leolvasás:**

A legmagasabb pont **15 mm**, ez a **csütörtökhöz** tartozik.

**A helyes válasz: Csütörtök.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Két üzem energiafogyasztása — vonaldiagram',
      difficulty: 2,
      scenario: 'A vonaldiagram két gyáregység (A és B üzem) havi energiafogyasztását mutatja megawattórában (MWh) januártól májusig.',
      question: 'Melyik hónapban volt a **legnagyobb a különbség** a két üzem fogyasztása között?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'A üzem',
            color: '#2563eb',
            points: [
              {
                x: 'Jan',
                y: 25
              },
              {
                x: 'Feb',
                y: 20
              },
              {
                x: 'Már',
                y: 20
              },
              {
                x: 'Ápr',
                y: 15
              },
              {
                x: 'Máj',
                y: 20
              }
            ]
          },
          {
            name: 'B üzem',
            color: '#ef4444',
            points: [
              {
                x: 'Jan',
                y: 20
              },
              {
                x: 'Feb',
                y: 25
              },
              {
                x: 'Már',
                y: 25
              },
              {
                x: 'Ápr',
                y: 30
              },
              {
                x: 'Máj',
                y: 25
              }
            ]
          }
        ],
        xLabel: 'Hónap',
        yLabel: 'Fogyasztás (MWh)',
        yMin: 0,
        yMax: 30
      },
      options: ['Január', 'Március', 'Április', 'Május'],
      answer: 'Április',
      keywords: ['vonaldiagram', 'különbség', 'összehasonlítás'],
      solution: `A két görbe közötti függőleges távolság (különbség) havonta:
- Január: $|25 - 20| = 5\\text{ MWh}$
- Február: $|20 - 25| = 5\\text{ MWh}$
- Március: $|20 - 25| = 5\\text{ MWh}$
- Április: $|15 - 30| = \\mathbf{15\\text{ MWh}}$
- Május: $|20 - 25| = 5\\text{ MWh}$

A legnagyobb különbség **áprilisban** volt.`
    }
  }
};
