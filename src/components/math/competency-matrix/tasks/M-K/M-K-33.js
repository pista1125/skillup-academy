export default {
  id: 'M-K-33',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '3.6',
      title: 'Három egymás utáni oldalszám',
      difficulty: 6,
      scenario: 'Egy mesekönyvben **három egymás utáni** oldalszám (például 7, 8, 9) összege **363**.',
      question: 'Melyik a **legnagyobb** a három oldalszám közül?',
      visual: {
        type: 'sequence',
        elements: ['?', '?', '?']
      },
      options: ['120. oldal', '121. oldal', '122. oldal', '123. oldal'],
      answer: '122. oldal',
      keywords: ['egymás utáni számok', 'osztás', 'logika'],
      solution: `Három egymás utáni szám közül a középső pontosan az összeg harmada:
363 : 3 = **121**.

Így a három oldalszám: **120**, **121** és **122**.
Ellenőrzés: 120 + 121 + 122 = 363.

A legnagyobb tehát a **122. oldal**.

*Vigyázz: a 121 a középső szám, a feladat viszont a legnagyobbat kérdezi!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Érvelés — 3 egymás utáni szám',
      difficulty: 6,
      scenario: 'Három **egymást követő egész szám** összege **48**.',
      question: 'Mi a **legkisebb** ezek közül?',
      visual: {
        type: 'formula',
        formula: '(n-1) + n + (n+1) = 48',
        variables: [
          {
            name: 'n',
            desc: 'középső szám'
          }
        ]
      },
      options: ['14', '15', '16', '17'],
      answer: '15',
      keywords: ['egyenlet', 'érvelés'],
      solution: `$3n = 48 \\Rightarrow n = 16$.

Számok: $15, 16, 17$. A legkisebb: **15**.`
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '3.5',
      title: 'Maradékok és oszthatóság — melyik állítás igaz?',
      difficulty: 6,
      scenario: 'Egy $n$ pozitív egész számot **6-tal osztva 5 maradékot** kapunk. Négy diák fogalmazott meg állítást az $n$ számról.',
      question: 'Melyik diákok állítása igaz **minden** ilyen $n$ számra?',
      visual: {
        type: 'table',
        caption: 'A négy diák állítása',
        headers: ['Diák', 'Állítás'],
        rows: [
          ['Anna', 'n biztosan páratlan szám.'],
          ['Bence', 'n + 1 biztosan osztható 6-tal.'],
          ['Csilla', 'n biztosan osztható 5-tel.'],
          ['Dávid', 'n² számot 3-mal osztva mindig 1 a maradék.']
        ]
      },
      options: ['Csak Anna és Bence', 'Anna, Bence és Dávid', 'Anna, Bence és Csilla', 'Mind a négy diáké'],
      answer: 'Anna, Bence és Dávid',
      keywords: ['maradékos osztás', 'oszthatóság', 'állítások értékelése'],
      solution: `Mivel $n$ 6-tal osztva 5 maradékot ad, felírható $n = 6k + 5$ alakban ($k \\ge 0$ egész).

- **Anna (IGAZ):** $n = 6k + 5 = 2(3k + 2) + 1$, tehát mindig páratlan.
- **Bence (IGAZ):** $n + 1 = 6k + 6 = 6(k + 1)$, mindig osztható 6-tal.
- **Csilla (HAMIS):** Ellenpélda: $n = 11$ ($11 = 6 \\cdot 1 + 5$), de 11 nem osztható 5-tel.
- **Dávid (IGAZ):** $n = 6k + 5 = 3(2k + 1) + 2$, tehát $n$ 3-mal osztva 2 maradékot ad. Ekkor:
  $$n^2 = (3m + 2)^2 = 9m^2 + 12m + 4 = 3(3m^2 + 4m + 1) + 1,$$
  vagyis $n^2$ 3-mal osztva mindig **1** maradékot ad.

Így **Anna, Bence és Dávid** állítása igaz minden ilyen számra.`
    }
  }
};
