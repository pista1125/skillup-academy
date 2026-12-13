export default {
  id: 'S-T-45',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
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
    }
  }
};
