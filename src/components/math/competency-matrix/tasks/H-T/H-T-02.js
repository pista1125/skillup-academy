export default {
  id: 'H-T-02',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Gyümölcsös ládák tömege',
      difficulty: 1,
      scenario: 'A táblázat négy gyümölcsös láda tömegét mutatja a piacon.',
      question: 'Melyik láda a **legnehezebb**?',
      visual: {
        type: 'table',
        headers: ['Láda', 'Gyümölcs', 'Tömeg (kg)'],
        rows: [
          ['A', 'Alma', 14],
          ['B', 'Körte', 11],
          ['C', 'Szilva', 18],
          ['D', 'Barack', 9]
        ]
      },
      options: ['A (Alma)', 'B (Körte)', 'C (Szilva)', 'D (Barack)'],
      answer: 'C (Szilva)',
      keywords: ['táblázat', 'leolvasás', 'összehasonlítás'],
      solution: `Hasonlítsuk össze a tömegeket: 9 kg, 11 kg, 14 kg, **18 kg**.

A legnagyobb szám a 18, tehát a **C (Szilva)** láda a legnehezebb.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Dobozok súlya',
      difficulty: 2,
      scenario: 'A táblázatban négy doboz tömegét látod kilogrammban.',
      question: 'Melyik doboz a **legnehezebb**?',
      visual: {
        type: 'table',
        caption: 'Dobozok tömege',
        headers: ['Doboz', 'Tömeg (kg)'],
        rows: [
          ['A', '7,8'],
          ['B', '7,08'],
          ['C', '8,7'],
          ['D', '8,07']
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['tizedes tört', 'összehasonlítás'],
      solution: `**Tizedes törtek összehasonlítása:**

- A: 7,8
- B: 7,08
- C: 8,7
- D: 8,07

A legnagyobb: **C (8,7 kg)**.`
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '1.2',
      title: 'Csomagküldés díjtáblázata',
      difficulty: 2,
      scenario: 'Egy futárszolgálat a csomagok szállítási díját ($y$, Ft) a csomag tömege ($x$, kg) alapján lineáris képlettel számolja. A táblázat négy csomag adatát mutatja.',
      question: 'Melyik hozzárendelési szabály adja meg a szállítási díjat ($y$) a tömeg ($x$) függvényében?',
      visual: {
        type: 'table',
        caption: 'Szállítási díjak',
        headers: ['Tömeg, x (kg)', '1', '2', '3', '5'],
        rows: [
          ['Díj, y (Ft)', '1200', '1500', '1800', '2400']
        ]
      },
      options: ['y = 300 · x + 900', 'y = 600 · x + 600', 'y = 900 · x + 300', 'y = 1200 · x'],
      answer: 'y = 300 · x + 900',
      keywords: ['hozzárendelési szabály', 'lineáris függvény', 'táblázat'],
      solution: `Minden $+1\\text{ kg}$ tömegnövekedéshez $+300\\text{ Ft}$ díjnövekedés tartozik ($1500 - 1200 = 300$, $1800 - 1500 = 300$), tehát $a = 300$.

Az alapdíj ($b$) az $x = 1$ sorból:
$$300 \\cdot 1 + b = 1200 \\implies b = 900$$

Ellenőrzés $x = 5$-re: $300 \\cdot 5 + 900 = 1500 + 900 = 2400\\text{ Ft}$. A szabály: $\\mathbf{y = 300 \\cdot x + 900}$.

*Az $y = 1200 \\cdot x$ csak az első oszlopra teljesül, $x = 2$-re már 2400-at adna.*`
    }
  }
};
