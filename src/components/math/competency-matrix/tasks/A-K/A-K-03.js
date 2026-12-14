export default {
  id: 'A-K-03',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett nagy kocka — sarkok és belseje',
      difficulty: 6,
      scenario: 'Egy 3 × 3 × 3-as nagy kockát kívülről minden oldalán pirosra festünk, majd szétszedjük 27 kis kockára.',
      question: 'Melyik állítás **igaz** a kis kockákra?',
      visual: {
        type: 'bigCube',
        n: 3
      },
      options: [
        'Pontosan 8 kis kockának van 3 festett lapja.',
        'Pontosan 6 kis kockának van 3 festett lapja.',
        'Minden kis kockának van legalább egy festett lapja.',
        'Egyetlen kis kockának sincs pontosan 2 festett lapja.'
      ],
      answer: 'Pontosan 8 kis kockának van 3 festett lapja.',
      keywords: ['kocka', 'sarok', 'állítás értékelése'],
      solution: `Vizsgáljuk meg, hány festett lapja lehet egy kis kockának!

- **3 festett lap:** csak a nagy kocka sarkain lévő kis kockáknak van 3 látható lapja. Egy kockának **8 sarka** van, tehát pontosan **8** ilyen kis kocka van. Az első állítás **igaz**.
- **2 festett lap:** az élek közepén lévő 12 kis kocka.
- **1 festett lap:** a 6 lap közepén lévő 6 kis kocka.
- **0 festett lap:** a nagy kocka legközepén 1 kis kocka teljesen festetlen marad.

*Vigyázz: a legbelső 1 kockát nem éri a festék, ezért nem igaz, hogy minden kis kocka festett!*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Kocka festése',
      difficulty: 7,
      scenario: 'Egy **3 × 3 × 3-as** nagy kockát úgy raktunk össze **1 cm³-es** kis kockákból, hogy a nagy kockát kívülről befestettük. Ezután szétszedtük.',
      question: 'Hány olyan kis kocka van, amelynek **pontosan 2 oldala** festett?',
      visual: {
        type: 'bigCube',
        n: 3,
        highlight: 'edge'
      },
      options: ['4', '8', '12', '24'],
      answer: '12',
      keywords: ['test paraméterei', 'kombinatorika', 'térbeli gondolkodás'],
      solution: `**Analízis egy 3×3×3-as kocka festett kis kockáin:**

- **3 oldala festett:** a 8 sarokkocka.
- **2 oldala festett:** az élek közepén található kockák — minden él közepén 1 kocka, a kockának 12 éle van → **12**.
- **1 oldala festett:** minden lap közepén 1 kocka × 6 lap = 6.
- **0 oldala festett:** a legbelső, 1 db.

Ellenőrzés: $8+12+6+1 = 27$ ✓

**A helyes válasz: 12.**`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett 5 × 5 × 5-ös kocka — ki téved?',
      difficulty: 6,
      scenario: `Egy **5 × 5 × 5**-ös nagy kockát kívülről teljesen pirosra festenek, majd szétszedik 125 darab egyforma kis kockára. Négy tanuló állítást fogalmaz meg a kis kockákról:

- **Anna:** „Pontosan 27 darab teljesen festetlen kis kocka van.”
- **Bence:** „A pontosan 1 lapon festett kis kockákból kevesebb van, mint a 2 lapon festettekből.”
- **Csilla:** „A pontosan 2 lapon festett kis kockák száma 36.”
- **Dávid:** „A legalább 2 lapon festett kis kockák száma 44.”`,
      question: 'Melyik tanuló állítása **HAMIS**?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 5,
          h: 5
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['Anna', 'Bence', 'Csilla', 'Dávid'],
      answer: 'Bence',
      keywords: ['festett kocka', 'állítások értékelése', 'térlátás'],
      solution: `Vizsgáljuk meg a kis kockák csoportjait az $5 \\times 5 \\times 5$-ös kockában:
- **0 lapon festett (belső mag):** $(5 - 2)^3 = 3^3 = 27$ db → **Anna igaz**.
- **1 lapon festett (lapközepek):** $6 \\cdot (5 - 2)^2 = 6 \\cdot 9 = 54$ db.
- **2 lapon festett (élközepek):** $12 \\cdot (5 - 2) = 12 \\cdot 3 = 36$ db → **Csilla igaz**.
- **3 lapon festett (csúcsok):** $8$ db.

Ellenőrzés: $27 + 54 + 36 + 8 = 125$ db.

- **Dávid:** legalább 2 lapon festett = $36 + 8 = 44$ db → **igaz**.
- **Bence:** 1 lapon festett ($54$) kevesebb lenne, mint 2 lapon festett ($36$)? Nem, $54 > 36$, tehát **Bence állítása hamis**.

*Gyakori tévedés a $3 \\times 3 \\times 3$-as kockából általánosítani, ahol valóban kevesebb az 1 lapon festett (6), mint a 2 lapon festett (12) — de $n \\ge 5$ esetén ez már megfordul.*`
    }
  }
};
