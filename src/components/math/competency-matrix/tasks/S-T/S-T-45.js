export default {
  id: 'S-T-45',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Igaz vagy hamis állítás?',
      difficulty: 1,
      scenario: 'A tanító néni négy állítást írt fel a táblára a számokról.',
      question: 'Melyik állítás **IGAZ**?',
      options: [
        'Minden 0-ra végződő szám páros',
        'A 15 páros szám',
        'Minden kétjegyű szám nagyobb 50-nél',
        'A 8 kisebb, mint 5'
      ],
      answer: 'Minden 0-ra végződő szám páros',
      keywords: ['logika', 'igazságérték', 'páros számok'],
      solution: `Nézzük meg sorban az állításokat:

- A 15 páratlan, a 20 kétjegyű de kisebb 50-nél, a 8 pedig nagyobb 5-nél — ezek hamisak.
- A **0-ra végződő számok** mind oszthatók 2-vel, tehát **minden 0-ra végződő szám páros**.`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '1.6',
      title: 'Igazságérték — egyszerű állítás',
      difficulty: 1,
      scenario: 'Tekintsd az alábbi állításokat a természetes számokról.',
      question: 'Melyik állítás **IGAZ**?',
      options: ['$7 > 9$', 'A 4 páratlan szám', '$12$ osztható $3$-mal', 'A 0 pozitív szám'],
      answer: '$12$ osztható $3$-mal',
      keywords: ['logika', 'igaz-hamis'],
      solution: `$12 = 3 \\cdot 4$, tehát **osztható 3-mal** → IGAZ.

A többi hamis.

**A helyes válasz: $12$ osztható $3$-mal.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Igazságérték — matematikai állítások',
      difficulty: 1,
      scenario: 'Olvasd el figyelmesen az alábbi négy matematikai állítást!',
      question: 'Melyik állítás **HAMIS**?',
      options: [
        'Minden négyzet téglalap.',
        'Van olyan prímszám, amelyik páros.',
        'Minden páros szám osztható 4-gyel.',
        'A 0 egész szám.'
      ],
      answer: 'Minden páros szám osztható 4-gyel.',
      keywords: ['logika', 'igazságérték', 'ellenpélda'],
      solution: `Ellenőrizzük az állításokat egyenként:

- „Minden négyzet téglalap.” — **igaz** (a négyzet derékszögű négyszög).
- „Van olyan prímszám, amelyik páros.” — **igaz** (a $2$ páros prímszám).
- **„Minden páros szám osztható 4-gyel.”** — **hamis**, ellenpélda például a $6$ vagy a $10$.
- „A 0 egész szám.” — **igaz**.

*Általános („minden…”) állítás cáfolatához egyetlen ellenpélda is elegendő.*`
    }
  }
};
