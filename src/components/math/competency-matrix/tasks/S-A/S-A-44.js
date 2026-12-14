export default {
  id: 'S-A-44',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '2.3',
      title: 'Kirándulóutak a kilátóhoz',
      difficulty: 4,
      scenario: 'A Táborból a Kilátóhoz kétféleképpen juthatunk el: az Erdőn át vezető ösvényeken, vagy a közvetlen patak menti úton (kék vonal). Mindig csak előre, a Kilátó felé haladunk.',
      question: 'Hány különböző útvonalon juthatunk el a Táborból a Kilátóhoz?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5,
        grid: false,
        shapes: [
          {
            kind: 'line',
            from: [1, 2.5],
            to: [3, 3.8],
            color: '#16a34a',
            width: 2.5
          },
          {
            kind: 'line',
            from: [3, 3.8],
            to: [5, 3.2],
            color: '#16a34a',
            width: 2.5
          },
          {
            kind: 'line',
            from: [1, 2.5],
            to: [3, 2.3],
            color: '#16a34a',
            width: 2.5
          },
          {
            kind: 'line',
            from: [3, 2.3],
            to: [5, 3.2],
            color: '#16a34a',
            width: 2.5
          },
          {
            kind: 'line',
            from: [5, 3.2],
            to: [7, 4.1],
            color: '#d97706',
            width: 2.5
          },
          {
            kind: 'line',
            from: [7, 4.1],
            to: [9, 2.5],
            color: '#d97706',
            width: 2.5
          },
          {
            kind: 'line',
            from: [5, 3.2],
            to: [9, 2.5],
            color: '#d97706',
            width: 2.5
          },
          {
            kind: 'line',
            from: [5, 3.2],
            to: [7, 2.1],
            color: '#d97706',
            width: 2.5
          },
          {
            kind: 'line',
            from: [7, 2.1],
            to: [9, 2.5],
            color: '#d97706',
            width: 2.5
          },
          {
            kind: 'line',
            from: [1, 2.5],
            to: [5, 0.9],
            color: '#0284c7',
            width: 2.5
          },
          {
            kind: 'line',
            from: [5, 0.9],
            to: [9, 2.5],
            color: '#0284c7',
            width: 2.5
          },
          {
            kind: 'point',
            at: [1, 2.5],
            color: '#1e293b'
          },
          {
            kind: 'point',
            at: [5, 3.2],
            color: '#1e293b'
          },
          {
            kind: 'point',
            at: [9, 2.5],
            color: '#1e293b'
          },
          {
            kind: 'text',
            at: [1, 1.85],
            text: 'Tábor',
            size: 13
          },
          {
            kind: 'text',
            at: [5, 3.85],
            text: 'Erdő',
            size: 13
          },
          {
            kind: 'text',
            at: [9, 1.85],
            text: 'Kilátó',
            size: 13
          },
          {
            kind: 'text',
            at: [5, 0.45],
            text: 'Patak menti út',
            size: 11,
            color: '#0284c7'
          }
        ]
      },
      options: ['5 útvonalon', '6 útvonalon', '7 útvonalon', '8 útvonalon'],
      answer: '7 útvonalon',
      keywords: ['útvonalak', 'eseménygráf', 'összeszámlálás'],
      solution: `1. Számoljuk meg az Erdőn át vezető útvonalakat:
- Táborból az Erdőbe **2** ösvény vezet.
- Az Erdőből a Kilátóhoz **3** ösvény vezet.
Így az Erdőn át 2 · 3 = 6 útvonal van.

2. Ehhez hozzáadjuk a közvetlen patak menti utat:
6 + 1 = **7 útvonalon**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Kéthúzásos kockadobás — összeg páros',
      difficulty: 5,
      scenario: 'Szabályos dobókockával **kétszer** dobunk, és összeadjuk a két dobott számot.',
      question: 'Mennyi a valószínűsége, hogy az **összeg páros**?',
      options: ['$\\tfrac{1}{4}$', '$\\tfrac{1}{3}$', '$\\tfrac{1}{2}$', '$\\tfrac{2}{3}$'],
      answer: '$\\tfrac{1}{2}$',
      keywords: ['valószínűség', 'két kocka', 'páros összeg'],
      solution: `**Összes kimenet:** $6 \\cdot 6 = 36$.

Az összeg páros, ha **mindkettő páros** vagy **mindkettő páratlan**.

- Mindkettő páros: $3 \\cdot 3 = 9$.
- Mindkettő páratlan: $3 \\cdot 3 = 9$.

**Kedvező összesen:** $9 + 9 = 18$.

$$P = \\dfrac{18}{36} = \\dfrac{1}{2}$$

**A helyes válasz: $\\tfrac{1}{2}$.**`
    },
    8: {
      contentSub: '4.4',
      thinkingSub: '2.3',
      title: 'Büfé-felmérés — becslés mintából',
      difficulty: 4,
      scenario: 'Egy 600 fős iskolában a diákönkormányzat meg akarja becsülni, hányan támogatják az egészséges büfékínálat bevezetését. Véletlenszerűen megkérdeztek 48 tanulót, és közülük 30-an igennel szavaztak.',
      question: 'A reprezentatív minta alapján körülbelül hány diák támogatja a javaslatot az egész iskolában?',
      visual: {
        type: 'table',
        caption: 'Reprezentatív mintavétel eredménye',
        headers: ['Válasz', 'Mintában (fő)'],
        rows: [
          ['Támogatja', '30'],
          ['Nem támogatja', '18'],
          ['Összesen megkérdezett', '48']
        ]
      },
      options: ['300 fő', '360 fő', '375 fő', '420 fő'],
      answer: '375 fő',
      keywords: ['mintavétel', 'relatív gyakoriság', 'becslés'],
      solution: `A mintában a támogatók relatív gyakorisága:

$$\\frac{30}{48} = \\frac{5}{8} = 0{,}625 = 62{,}5\\%$$

Ezt az arányt kiterjesztjük a 600 fős teljes iskolára:

$$600 \\cdot \\frac{5}{8} = 75 \\cdot 5 = \\mathbf{375} \\text{ fő}$$

*A 360 fő pontatlan, 60%-os kerekítésből adódik, a 300 fő pedig csak a tanulók fele.*`
    }
  }
};
