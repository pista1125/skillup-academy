export default {
  id: 'H-K-32',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '3.5',
      title: 'Születési hónap és kvízeredmény',
      difficulty: 5,
      scenario: 'A pontdiagram 8 tanuló születési hónapját (1 = január, 2 = február, …) és egy kvízen elért helyes válaszainak számát mutatja.',
      question: 'Mit mutat a diagram a születési hónap és a kvízeredmény kapcsolatáról?',
      visual: {
        type: 'scatterPlot',
        xMin: 1,
        xMax: 10,
        yMin: 0,
        yMax: 10,
        xLabel: 'Születési hónap',
        yLabel: 'Helyes válaszok (db)',
        points: [
          {
            x: 2,
            y: 8
          },
          {
            x: 3,
            y: 3
          },
          {
            x: 4,
            y: 9
          },
          {
            x: 5,
            y: 5
          },
          {
            x: 6,
            y: 2
          },
          {
            x: 7,
            y: 8
          },
          {
            x: 8,
            y: 4
          },
          {
            x: 9,
            y: 7
          }
        ]
      },
      options: [
        'Nincs egyértelmű kapcsolat a két adat között.',
        'A későbbi hónapban születettek mindig több pontot kaptak.',
        'A korai hónapban születettek mindig több pontot kaptak.',
        'Minden tanuló legalább 5 helyes választ adott.'
      ],
      answer: 'Nincs egyértelmű kapcsolat a két adat között.',
      keywords: ['pontdiagram', 'függetlenség', 'állítás értékelése'],
      solution: `Nézzük meg a pontok elhelyezkedését: a korai hónapokban is van magas (8, 9) és alacsony (3) eredmény, és a későbbi hónapokban is (2, 4, 7, 8).

A pontok összevissza szóródnak, sem emelkedő, sem csökkenő irány nem látszik, tehát **nincs egyértelmű kapcsolat a két adat között**.

*Vigyázz: nem minden pontdiagram mutat összefüggést — ha a pontok szétszórva állnak, a két mennyiség független!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Cipőméret × Versenyidő',
      difficulty: 6,
      scenario: 'A pontdiagram különböző tanulók cipőméretét és 400 m-es idejét (mp) mutatja.',
      question: 'Milyen **összefüggés** van cipőméret és futóidő között?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Cipőméret',
        yLabel: 'Idő (mp)',
        xMin: 34,
        xMax: 44,
        yMin: 60,
        yMax: 90,
        points: [
          {
            x: 35,
            y: 78
          },
          {
            x: 36,
            y: 72
          },
          {
            x: 38,
            y: 82
          },
          {
            x: 39,
            y: 68
          },
          {
            x: 40,
            y: 75
          },
          {
            x: 41,
            y: 65
          },
          {
            x: 42,
            y: 85
          },
          {
            x: 43,
            y: 70
          }
        ]
      },
      options: [
        'Nincs egyértelmű kapcsolat',
        'Nagyobb méret → gyorsabb',
        'Nagyobb méret → lassabb',
        'Egyenes arány'
      ],
      answer: 'Nincs egyértelmű kapcsolat',
      keywords: ['pontdiagram', 'szórás'],
      solution: 'A pontok **szórtan** helyezkednek el, nincs egyértelmű trend: **nincs egyértelmű kapcsolat**.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '3.2',
      title: 'Két elektromos roller merülése',
      difficulty: 6,
      scenario: 'Két elektromos roller (A és B típus) akkumulátorának töltöttségét (%) figyelték a megtett távolság függvényében. Az A típus teljesen feltöltve (100%), a B típus 80%-os töltöttséggel indult, és mindkettő egyenletesen merül.',
      question: 'Hány kilométer megtétele után lesz pontosan **azonos** a két roller töltöttsége, és hány százalékon?',
      visual: {
        type: 'lineChart',
        xLabel: 'Megtett út (km)',
        yLabel: 'Töltöttség (%)',
        yMin: 0,
        yMax: 100,
        series: [
          {
            name: 'A típus',
            color: '#2563eb',
            points: [
              {
                x: '0',
                y: 100
              },
              {
                x: '10',
                y: 80
              },
              {
                x: '20',
                y: 60
              },
              {
                x: '30',
                y: 40
              },
              {
                x: '40',
                y: 20
              },
              {
                x: '50',
                y: 0
              }
            ]
          },
          {
            name: 'B típus',
            color: '#ef4444',
            points: [
              {
                x: '0',
                y: 80
              },
              {
                x: '10',
                y: 68
              },
              {
                x: '20',
                y: 56
              },
              {
                x: '30',
                y: 44
              },
              {
                x: '40',
                y: 32
              },
              {
                x: '50',
                y: 20
              }
            ]
          }
        ]
      },
      options: ['20 km után, 60%-nál', '24 km után, 52%-nál', '25 km után, 50%-nál', '30 km után, 42%-nál'],
      answer: '25 km után, 50%-nál',
      keywords: ['vonaldiagram', 'lineáris függvény', 'metszéspont'],
      solution: `Írjuk fel mindkét roller töltöttségét a megtett út ($x$, km) függvényében:
- **A típus:** 10 km alatt $20\\%$-ot merül ($2\\%$/km) $\\implies y_A = 100 - 2x$.
- **B típus:** 10 km alatt $12\\%$-ot merül ($1{,}2\\%$/km) $\\implies y_B = 80 - 1{,}2x$.

**Metszéspont ($y_A = y_B$):**
$$100 - 2x = 80 - 1{,}2x \\implies 20 = 0{,}8x \\implies x = \\frac{20}{0{,}8} = \\mathbf{25\\text{ km}}.$$

**Közös töltöttség:** $y = 100 - 2 \\cdot 25 = \\mathbf{50\\%}$.

*A grafikonon is látszik: 20 km-nél még A van feljebb (60% vs. 56%), 30 km-nél már B (44% vs. 40%), pontosan félúton metszik egymást.*`
    }
  }
};
