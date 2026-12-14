export default {
  id: 'H-T-34',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Fagyieladás tavasztól nyárig',
      difficulty: 2,
      scenario: 'A diagram azt mutatja, hány doboz epres fagyit adtak el a cukrászdában négy hónap alatt.',
      question: 'Melyik hónapban adtak el a **legtöbb** doboz fagyit?',
      visual: {
        type: 'barChart',
        xLabel: 'Hónap',
        yLabel: 'Doboz',
        yMin: 0,
        yMax: 70,
        bars: [
          {
            label: 'Ápr',
            value: 35,
            color: '#2563eb'
          },
          {
            label: 'Máj',
            value: 50,
            color: '#16a34a'
          },
          {
            label: 'Jún',
            value: 65,
            color: '#f59e0b'
          },
          {
            label: 'Júl',
            value: 55,
            color: '#ef4444'
          }
        ]
      },
      options: ['Április', 'Május', 'Június', 'Július'],
      answer: 'Június',
      keywords: ['oszlopdiagram', 'leolvasás', 'összehasonlítás'],
      solution: 'A legmagasabb oszlop a **Jún** (június) oszlopa, amely **65** dobozt mutat.'
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Diagram — eladások',
      difficulty: 2,
      scenario: 'A diagram eladások adatait mutatja.',
      question: 'Hol a **legnagyobb** érték?',
      visual: {
        type: 'barChart',
        xLabel: '',
        yLabel: '',
        yMin: 0,
        yMax: 50,
        bars: [
          {
            label: 'Jan',
            value: 30,
            color: '#2563eb'
          },
          {
            label: 'Feb',
            value: 25,
            color: '#16a34a'
          },
          {
            label: 'Már',
            value: 35,
            color: '#f59e0b'
          },
          {
            label: 'Ápr',
            value: 40,
            color: '#ef4444'
          },
          {
            label: 'Máj',
            value: 28,
            color: '#8b5cf6'
          }
        ]
      },
      options: ['Jan', 'Feb', 'Már', 'Ápr', 'Máj'],
      answer: 'Ápr',
      keywords: ['oszlopdiagram'],
      solution: 'A legmagasabb: **Ápr** (40).'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Használt e-kerékpár választása',
      difficulty: 4,
      scenario: `Dóra apukája használt elektromos kerékpárt szeretne venni. Négy hirdetés adatait táblázatba gyűjtötte, és az alábbi három szempont szerint választ:
- legfeljebb **320 000 Ft**-ba kerüljön,
- **2021-es** vagy újabb évjáratú legyen,
- a futott távolsága ne haladja meg a **2 500 km**-t.`,
      question: 'Melyik kerékpár felel meg mindhárom feltételnek?',
      visual: {
        type: 'table',
        caption: 'Használt e-kerékpár ajánlatok',
        headers: ['Jellemző', 'Alba', 'Bora', 'Ciro', 'Duna'],
        rows: [
          ['Évjárat', '2022', '2020', '2021', '2023'],
          ['Ár (Ft)', '335 000', '295 000', '315 000', '318 000'],
          ['Futott km', '1 800', '2 100', '2 400', '2 850'],
          ['Akkumulátor', '500 Wh', '400 Wh', '500 Wh', '625 Wh']
        ]
      },
      options: ['Alba', 'Bora', 'Ciro', 'Duna'],
      answer: 'Ciro',
      keywords: ['adatleolvasás', 'táblázat', 'feltételek ellenőrzése'],
      solution: `Ellenőrizzük a négy ajánlatot sorban a három feltételre:
- **Alba:** az ára $335\\,000 > 320\\,000$ Ft — kiesik.
- **Bora:** az évjárata $2020 < 2021$ — kiesik.
- **Ciro:** évjárat $2021 \\ge 2021$, ár $315\\,000 \\le 320\\,000$ Ft, futott táv $2400 \\le 2500$ km — **megfelel**.
- **Duna:** a futott táv $2850 > 2500$ km — kiesik.

*A „2021-es vagy újabb” feltételbe a 2021-es évjárat még beletartozik.*`
    }
  }
};
