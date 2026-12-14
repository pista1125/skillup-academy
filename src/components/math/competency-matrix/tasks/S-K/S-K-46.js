export default {
  id: 'S-K-46',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.2',
      thinkingSub: '3.5',
      title: 'Gyümölcsök az ebédlőben — hamis állítás',
      difficulty: 6,
      scenario: 'Az iskolai ebédlőben négy napon át feljegyezték, hány darab alma és körte fogyott el.',
      question: 'Melyik állítás **HAMIS** a diagram alapján?',
      visual: {
        type: 'groupedBar',
        categories: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök'],
        series: [
          {
            name: 'Alma',
            color: '#ef4444',
            values: [24, 30, 18, 28]
          },
          {
            name: 'Körte',
            color: '#22c55e',
            values: [16, 20, 22, 12]
          }
        ],
        yMax: 40,
        yLabel: 'Elfogyott gyümölcs (db)'
      },
      options: [
        'A négy nap alatt összesen 100 alma fogyott',
        'Szerdán volt az egyetlen nap, amikor több körte fogyott, mint alma',
        'Kedden fogyott a legtöbb gyümölcs összesen',
        'Csütörtökön pontosan kétszer annyi alma fogyott, mint körte'
      ],
      answer: 'Csütörtökön pontosan kétszer annyi alma fogyott, mint körte',
      keywords: ['diagram', 'állítások értékelése', 'hamis állítás'],
      solution: `Ellenőrizzük sorban a négy állítást:
- Alma összesen: 24 + 30 + 18 + 28 = **100 db** → igaz.
- Szerdán 22 körte és 18 alma fogyott (22 > 18), a többi napon az alma volt több → igaz.
- Napi összesen: hétfő 40, kedd **50**, szerda 40, csütörtök 40 → kedden fogyott a legtöbb, igaz.
- Csütörtökön 12 körte és 28 alma fogyott. A 12 kétszerese 2 · 12 = **24**, nem 28 → ez **HAMIS**!

*Vigyázz: a kérdés a HAMIS állítást keresi, nem az igazat!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Diagram elemzés — igaz állítás',
      difficulty: 6,
      scenario: 'A groupedBar diagram a 6.a és 6.b osztály néhány tantárgyi átlagát mutatja.',
      question: 'Melyik állítás **IGAZ**?',
      visual: {
        type: 'groupedBar',
        categories: ['Matek', 'Magyar', 'Történelem'],
        yMax: 5,
        yLabel: 'Átlag',
        series: [
          {
            name: '6.a',
            color: '#2563eb',
            values: [4.2, 3.8, 4]
          },
          {
            name: '6.b',
            color: '#ef4444',
            values: [3.9, 4.5, 3.8]
          }
        ]
      },
      options: [
        'A 6.b minden tárgyban jobb.',
        'A 6.a matekból jobb, a 6.b magyarból jobb.',
        'A két osztály minden tárgyban egyforma.',
        'A 6.b matekból jobb, mint a 6.a.'
      ],
      answer: 'A 6.a matekból jobb, a 6.b magyarból jobb.',
      keywords: ['diagram', 'logika', 'összehasonlítás'],
      solution: `**Matek:** 6.a = 4,2 > 6.b = 3,9 → 6.a jobb ✓

**Magyar:** 6.a = 3,8 < 6.b = 4,5 → 6.b jobb ✓

**Történelem:** 6.a = 4,0 > 6.b = 3,8 → 6.a jobb.

A „6.a matekból jobb, 6.b magyarból jobb" **IGAZ**.

**A helyes válasz: „A 6.a matekból jobb, a 6.b magyarból jobb."**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '3.5',
      title: 'Kerékpáreladások — darabszám és arány',
      difficulty: 5,
      scenario: 'A csoportosított oszlopdiagram két kerékpárbolt (Központi és Kertvárosi) havi eladásait mutatja három kategóriában.',
      question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
      visual: {
        type: 'groupedBar',
        categories: ['Városi', 'Túra', 'Gyerek'],
        series: [
          {
            name: 'Központi',
            color: '#2563eb',
            values: [40, 30, 30]
          },
          {
            name: 'Kertvárosi',
            color: '#16a34a',
            values: [30, 20, 10]
          }
        ],
        yMax: 50,
        yLabel: 'Eladott darab'
      },
      options: [
        'A Központi boltban nagyobb a városi kerékpárok aránya az összeladáson belül, mint a Kertvárosiban.',
        'A Kertvárosi boltban a városi kerékpárok az összeladás pontosan 50%-át teszik ki, míg a Központiban 40%-át.',
        'A két boltban együtt a túrakerékpárokból adták el a legkevesebbet.',
        'A Központi boltban pontosan kétszer annyi kerékpárt adtak el összesen, mint a Kertvárosiban.'
      ],
      answer: 'A Kertvárosi boltban a városi kerékpárok az összeladás pontosan 50%-át teszik ki, míg a Központiban 40%-át.',
      keywords: ['csoportosított oszlopdiagram', 'relatív gyakoriság', 'állítás értékelése'],
      solution: `Számoljuk ki a két bolt összeladását:
- **Központi:** $40 + 30 + 30 = 100$ db.
- **Kertvárosi:** $30 + 20 + 10 = 60$ db.

Ellenőrizzük a városi kerékpárok **arányát**:
- Központi: $\\frac{40}{100} = 40\\%$.
- Kertvárosi: $\\frac{30}{60} = 50\\%$.

Tehát a **második állítás IGAZ**.

*A többi állítás hamis: az első összekeveri a nagyobb darabszámot ($40 > 30$) a nagyobb aránnyal; a harmadikban a gyerekkerékpárból fogyott a legkevesebb ($40 < 50$); a negyedikben $100 \\ne 2 \\cdot 60$.*`
    }
  }
};
