export default {
  id: 'M-T-19',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Kerekítés százasra',
      difficulty: 1,
      scenario: 'Az iskolai könyvtár polcain **2374** mesekönyv sorakozik.',
      question: 'Mennyi a **2374** százasokra kerekítve?',
      visual: {
        type: 'numberLine',
        min: 2300,
        max: 2400,
        divisions: 10,
        labelEvery: 5,
        points: [
          {
            x: 2374,
            label: '2374'
          }
        ]
      },
      options: ['2300 db', '2370 db', '2380 db', '2400 db'],
      answer: '2400 db',
      keywords: ['kerekítés', 'százasok', 'számegyenes'],
      solution: `Százasokra kerekítésnél a tízesek helyén álló számjegyet nézzük: ez a **7**.

Mivel 7 ≥ 5, felfelé kerekítünk: **2400 db**. (A számegyenesen is a 2400-hoz van közelebb.)`
    },
    6: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Skála-leolvasás — hőmérséklet',
      difficulty: 2,
      scenario: 'A rajzon egy hőmérő kijelzése látható.',
      question: 'Hány °C a leolvasott érték?',
      visual: {
        type: 'scale',
        min: -20,
        max: 40,
        step: 5,
        unit: '°C',
        value: 18,
        label: 'Hőmérő'
      },
      options: ['13 °C', '18 °C', '23 °C', '28 °C'],
      answer: '18 °C',
      keywords: ['skála', 'leolvasás'],
      solution: `A mutató **18 °C**-nál áll.

**A helyes válasz: 18 °C.**`
    },
    8: {
      contentSub: '1.2.4',
      thinkingSub: '1.4',
      title: 'Térképes méretarány',
      difficulty: 3,
      scenario: 'Egy turistatérkép méretaránya **1 : 25 000**. A térképen két kilátó távolsága pontosan **6 cm**.',
      question: 'Hány kilométer a két kilátó valódi távolsága légvonalban?',
      options: ['1,5 km', '15 km', '0,15 km', '2,5 km'],
      answer: '1,5 km',
      keywords: ['méretarány', 'térkép', 'mértékegység-átváltás'],
      solution: `Az $1 : 25\\,000$ méretarány azt jelenti, hogy $1\\text{ cm}$ a térképen a valóságban $25\\,000\\text{ cm} = 250\\text{ m}$.

Így $6\\text{ cm}$ a valóságban:
$6 \\cdot 250\\text{ m} = 1\\,500\\text{ m} = \\mathbf{1{,}5}\\text{ km}$.

*Ellenőrzés centiméterben: $6 \\cdot 25\\,000 = 150\\,000\\text{ cm}$, és $1\\text{ km} = 100\\,000\\text{ cm}$.*`
    }
  }
};
