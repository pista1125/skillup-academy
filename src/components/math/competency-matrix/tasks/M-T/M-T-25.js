export default {
  id: 'M-T-25',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Csokoládé negyede',
      difficulty: 4,
      scenario: 'Egy tábla csokoládét **12 egyenlő** kockára törtek. Kristóf megette a tábla **egynegyed** részét (a zöldre színezett részt).',
      question: 'Hány kocka csokoládét evett meg Kristóf?',
      visual: {
        type: 'grid',
        w: 4,
        h: 3,
        shadedCells: [
          [0, 0],
          [0, 1],
          [0, 2]
        ]
      },
      options: ['2 kockát', '3 kockát', '4 kockát', '6 kockát'],
      answer: '3 kockát',
      keywords: ['negyed', 'tört', 'osztás'],
      solution: `A 12 kocka egynegyed részét úgy kapjuk meg, hogy elosztjuk 4-gyel:

12 : 4 = **3 kocka**. (Az ábrán is 3 zöld kocka látható.)`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Blokk összegzése',
      difficulty: 2,
      scenario: 'Nézd meg az alábbi vásárlási blokkot.',
      question: 'Mennyi az **összesen fizetendő**?',
      visual: {
        type: 'table',
        caption: 'Blokk',
        headers: ['Termék', 'db', 'Egységár', 'Összesen'],
        rows: [
          ['Jegy', '3', '2500 Ft', '7500 Ft'],
          ['Popcorn', '2', '990 Ft', '1980 Ft'],
          ['Üdítő', '3', '490 Ft', '1470 Ft']
        ]
      },
      options: ['10 850 Ft', '10 950 Ft', '11 050 Ft', '11 950 Ft'],
      answer: '10 950 Ft',
      keywords: ['műveletsor', 'összeadás'],
      solution: `- Jegy: $3 \\cdot 2500 = 7500$ Ft
- Popcorn: $2 \\cdot 990 = 1980$ Ft
- Üdítő: $3 \\cdot 490 = 1470$ Ft

**Összesen: 10 950 Ft.**`
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '1.4',
      title: 'Két üstökös találkozása',
      difficulty: 3,
      scenario: 'Két visszatérő üstökös **2024-ben** egyszerre volt látható az égbolton. Az A üstökös **6 évente**, a B üstökös **8 évente** tér vissza.',
      question: 'Melyik évben lesznek legközelebb újra egyszerre láthatók?',
      visual: {
        type: 'timelineYears',
        start: 2024,
        end: 2036,
        series: [
          {
            label: 'A (6 év)',
            step: 6,
            color: '#2563eb'
          },
          {
            label: 'B (8 év)',
            step: 8,
            color: '#ef4444'
          }
        ]
      },
      options: ['2048-ban', '2038-ban', '2072-ben', '2040-ben'],
      answer: '2048-ban',
      keywords: ['legkisebb közös többszörös', 'lkkt', 'időszámítás'],
      solution: `A két periódus legkisebb közös többszörösét keressük:
- $6$ többszörösei: $6, 12, 18, \\mathbf{24}, 30, \\dots$
- $8$ többszörösei: $8, 16, \\mathbf{24}, 32, \\dots$

Tehát $\\text{lkkt}(6; 8) = 24$ év múlva találkoznak újra:
$2024 + 24 = \\mathbf{2048}$-ban.

*A 2072 a két szám szorzatával ($6 \\cdot 8 = 48$ év) számolna, nem a legkisebb közös többszörössel.*`
    }
  }
};
