export default {
  id: 'H-K-12',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Két palánta növekedése',
      difficulty: 5,
      scenario: 'A vonaldiagram egy napraforgó- és egy paradicsompalánta magasságát mutatja az ültetést követő 3 héten át. Mindkét növény egyenletesen nő.',
      question: 'Ha ugyanígy nőnek tovább, hány centiméterrel lesz magasabb a napraforgó a paradicsomnál a **4. héten**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Idő',
        yLabel: 'Magasság (cm)',
        yMin: 0,
        yMax: 30,
        series: [
          {
            name: 'Napraforgó',
            color: '#f59e0b',
            points: [
              {
                x: '0. hét',
                y: 0
              },
              {
                x: '1. hét',
                y: 10
              },
              {
                x: '2. hét',
                y: 20
              },
              {
                x: '3. hét',
                y: 30
              }
            ]
          },
          {
            name: 'Paradicsom',
            color: '#16a34a',
            points: [
              {
                x: '0. hét',
                y: 10
              },
              {
                x: '1. hét',
                y: 15
              },
              {
                x: '2. hét',
                y: 20
              },
              {
                x: '3. hét',
                y: 25
              }
            ]
          }
        ]
      },
      options: ['5 cm-rel', '10 cm-rel', '15 cm-rel', '40 cm-rel'],
      answer: '10 cm-rel',
      keywords: ['vonaldiagram', 'folytatás', 'növekedési ütem'],
      solution: `Olvassuk le a grafikonról, mennyit nőnek hetente a növények!

- A napraforgó hetente **10 cm**-t nő (0 → 10 → 20 → 30), ezért a 4. héten: 30 + 10 = **40 cm** lesz.
- A paradicsom hetente **5 cm**-t nő (10 → 15 → 20 → 25), ezért a 4. héten: 25 + 5 = **30 cm** lesz.

A különbség a 4. héten: 40 − 30 = **10 cm**.

*Vigyázz: az 5 cm csak a 3. heti különbség, a 40 cm pedig a napraforgó teljes magassága, nem a különbség!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Magasság (cm) × Tömeg (kg)',
      difficulty: 6,
      scenario: 'A pontdiagram magasság (cm) és tömeg (kg) kapcsolatát mutatja.',
      question: 'Milyen az összefüggés?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Magasság (cm)',
        yLabel: 'Tömeg (kg)',
        xMin: 130,
        xMax: 180,
        yMin: 30,
        yMax: 80,
        points: [
          {
            x: 135,
            y: 35
          },
          {
            x: 145,
            y: 42
          },
          {
            x: 155,
            y: 50
          },
          {
            x: 160,
            y: 55
          },
          {
            x: 170,
            y: 65
          },
          {
            x: 175,
            y: 72
          },
          {
            x: 180,
            y: 78
          }
        ]
      },
      options: ['Magasabb → nehezebb', 'Magasság nő → Tömeg csökken', 'Nincs kapcsolat', 'Fordított arány'],
      answer: 'Magasabb → nehezebb',
      keywords: ['pontdiagram', 'összefüggés'],
      solution: 'A pontok trendje: **Magasabb → nehezebb**.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '3.5',
      title: 'Napelemek dőlésszöge és termelése',
      difficulty: 4,
      scenario: 'Egy kísérletben különböző dőlésszögű napelemek napi energiatermelését (kWh) mérték azonos napsütéses napon, és az eredményeket pontdiagramon ábrázolták.',
      question: 'Melyik állítás írja le helyesen a pontdiagramon látható összefüggést?',
      visual: {
        type: 'scatterPlot',
        points: [
          {
            x: 10,
            y: 14
          },
          {
            x: 20,
            y: 18
          },
          {
            x: 30,
            y: 21
          },
          {
            x: 35,
            y: 22
          },
          {
            x: 45,
            y: 21
          },
          {
            x: 60,
            y: 17
          },
          {
            x: 70,
            y: 13
          }
        ],
        xMin: 0,
        xMax: 80,
        yMin: 10,
        yMax: 25,
        xLabel: 'Dőlésszög (fok)',
        yLabel: 'Napi termelés (kWh)'
      },
      options: [
        'A termelés a dőlésszög növelésével végig egyenletesen nő.',
        'A termelés egy optimális dőlésszögig nő, majd meredekebb szögnél csökken.',
        'A dőlésszög és a termelés fordítottan arányos egymással.',
        'Nincs felismerhető összefüggés a dőlésszög és a termelés között.'
      ],
      answer: 'A termelés egy optimális dőlésszögig nő, majd meredekebb szögnél csökken.',
      keywords: ['pontdiagram', 'nemlineáris összefüggés', 'maximum'],
      solution: `A pontok $10^\\circ$-tól $35^\\circ$-ig emelkednek ($14\\text{ kWh} \\to 22\\text{ kWh}$), majd $35^\\circ$ fölött ismét csökkennek ($22\\text{ kWh} \\to 13\\text{ kWh}$).

Ez egy **maximumhellyel rendelkező** (nemlineáris) összefüggés: körülbelül $35^\\circ$-nál a legnagyobb a napi energiatermelés.

*Sokan a „nincs összefüggés” választ jelölik, mert a pontok nem egyetlen egyenesre illeszkednek — pedig az ívelt alakzat nagyon is határozott szabályszerűséget mutat.*`
    }
  }
};
