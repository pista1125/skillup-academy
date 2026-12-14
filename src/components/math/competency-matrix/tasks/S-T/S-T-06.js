export default {
  id: 'S-T-06',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Dobókocka — páros dobások',
      difficulty: 2,
      scenario: 'Zsófi 20-szor dobott egy hagyományos dobókockával, és gyakorisági táblázatba írta az eredményeket.',
      question: 'Hányszor dobott Zsófi **páros számot** (2-est, 4-est vagy 6-ost)?',
      visual: {
        type: 'frequencyTable',
        caption: 'Dobások eredménye',
        headers: ['Dobott szám', 'Hányszor fordult elő'],
        rows: [
          ['1', 3],
          ['2', 4],
          ['3', 2],
          ['4', 5],
          ['5', 3],
          ['6', 3]
        ]
      },
      options: ['8 alkalommal', '10 alkalommal', '12 alkalommal', '14 alkalommal'],
      answer: '12 alkalommal',
      keywords: ['gyakorisági táblázat', 'páros szám', 'dobókocka'],
      solution: `A páros számok a 2, a 4 és a 6. Összeadjuk a gyakoriságukat:
4 + 5 + 3 = **12 alkalommal** dobott páros számot.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Dobókocka — páros/páratlan gyakoriság',
      difficulty: 1,
      scenario: 'Egy dobókockát 24-szer feldobtunk, és feljegyeztük, hány darab páros és páratlan szám jött ki.',
      question: 'A táblázat alapján **hány** páros dobást jegyeztünk fel?',
      visual: {
        type: 'frequencyTable',
        caption: 'Dobások megoszlása',
        headers: ['Típus', 'Gyakoriság'],
        rows: [
          ['Páros', 10],
          ['Páratlan', 14]
        ]
      },
      options: ['8', '10', '12', '14'],
      answer: '10',
      keywords: ['gyakoriság', 'leolvasás'],
      solution: `**Leolvasás a gyakorisági táblázatból:**

A **Páros** sorban szereplő érték: **10**.

Ellenőrzés: $10 + 14 = 24$ ✓

**A helyes válasz: 10.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Dobókocka-kísérlet — medián',
      difficulty: 3,
      scenario: 'Egy dobókockával **21 alkalommal** dobtak, a dobott számok gyakoriságát a táblázat rögzíti.',
      question: 'Mennyi a 21 dobásból álló adatsor mediánja?',
      visual: {
        type: 'frequencyTable',
        caption: '21 dobás eredménye',
        headers: ['Dobott szám', 'Gyakoriság (db)'],
        rows: [
          ['1', 2],
          ['2', 3],
          ['3', 4],
          ['4', 5],
          ['5', 4],
          ['6', 3]
        ]
      },
      options: ['3', '3,5', '4', '5'],
      answer: '4',
      keywords: ['medián', 'gyakorisági táblázat', 'sorba rendezés'],
      solution: `$21$ adat esetén a medián a növekvő sorrendben álló **11. elem** ($\\frac{21 + 1}{2} = 11$).

A halmozott gyakoriságok:
- 1-esig: $2$ db
- 2-esig: $2 + 3 = 5$ db
- 3-asig: $5 + 4 = 9$ db
- 4-esig: $9 + 5 = 14$ db

A 10., 11., 12., 13. és 14. elem egyaránt **4**, így a medián $\\mathbf{4}$.

*A 3,5 az $1, 2, 3, 4, 5, 6$ számok közepe lenne a gyakoriságok figyelmen kívül hagyásával.*`
    }
  }
};
