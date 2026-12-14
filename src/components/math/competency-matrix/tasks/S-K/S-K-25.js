export default {
  id: 'S-K-25',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Testvérek a családi napon',
      difficulty: 5,
      scenario: 'A 4.b osztály 24 tanulóját megkérdezték, hány testvérük van. A családi napra minden negyedikes elhozza az **összes testvérét** is.',
      question: 'Hány **gyerek** lesz ott összesen a családi napon (a 4.b-sek és a testvéreik együtt)?',
      visual: {
        type: 'frequencyTable',
        caption: 'Testvérek száma a 4.b osztályban',
        headers: ['Testvérek száma', 'Gyerekek száma'],
        rows: [
          ['0 testvér', 6],
          ['1 testvér', 10],
          ['2 testvér', 5],
          ['3 testvér', 3]
        ]
      },
      options: ['29 gyerek', '30 gyerek', '48 gyerek', '53 gyerek'],
      answer: '53 gyerek',
      keywords: ['gyakorisági táblázat', 'összesítés', 'szorzás'],
      solution: `Először számoljuk ki, hány **testvér** érkezik összesen!

- 6 gyereknek 0 testvére van: 6 · 0 = 0
- 10 gyereknek 1 testvére van: 10 · 1 = 10
- 5 gyereknek 2 testvére van: 5 · 2 = 10
- 3 gyereknek 3 testvére van: 3 · 3 = 9

Testvérek száma együtt: 0 + 10 + 10 + 9 = **29 testvér**.

Ne felejtsük ki magukat a negyedikeseket sem (24 fő):
24 + 29 = **53 gyerek** lesz összesen a családi napon.

*Vigyázz: a 29 csak a testvérek száma — a 4.b-s gyerekeket is hozzá kell adni!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Medián gyakoriságból',
      difficulty: 6,
      scenario: 'Az osztály 25 tanulójának magasságát táblázat mutatja.',
      question: 'Mennyi a **medián** magasság?',
      visual: {
        type: 'frequencyTable',
        caption: 'Magasságok (cm)',
        headers: ['Magasság', 'Tanulók'],
        rows: [
          ['145', 3],
          ['150', 5],
          ['155', 7],
          ['160', 6],
          ['165', 4]
        ]
      },
      options: ['150', '155', '157,5', '160'],
      answer: '155',
      keywords: ['medián', 'gyakoriság'],
      solution: `**Páratlan elemszám (25):** a **13.** elem a medián.

Kumulatív gyakoriság: 145 → 3, 150 → 8, 155 → 15, ...

A 13. elem a **155 cm** sávba esik.

**A helyes válasz: 155 cm.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Módusz, medián és átlag összevetése',
      difficulty: 5,
      scenario: 'Egy 15 fős csoport tanulói megszámolták, hány könyvet olvastak el a nyári szünetben. Az adatokat a pontdiagram mutatja.',
      question: 'Melyik sorrend igaz az adatsor **móduszára**, **mediánjára** és **átlagára**?',
      visual: {
        type: 'dotPlot',
        dots: [
          {
            x: 0,
            count: 1
          },
          {
            x: 1,
            count: 1
          },
          {
            x: 2,
            count: 4
          },
          {
            x: 3,
            count: 2
          },
          {
            x: 4,
            count: 3
          },
          {
            x: 5,
            count: 3
          },
          {
            x: 6,
            count: 1
          }
        ],
        xMin: 0,
        xMax: 6,
        label: 'Nyáron elolvasott könyvek száma (db)'
      },
      options: [
        'módusz < medián < átlag',
        'módusz < átlag < medián',
        'medián < módusz < átlag',
        'átlag < medián < módusz'
      ],
      answer: 'módusz < medián < átlag',
      keywords: ['módusz', 'medián', 'átlag', 'pontdiagram'],
      solution: `Olvassuk le a 15 adatot növekvő sorrendben:
$$0;\\ 1;\\ 2;\\ 2;\\ 2;\\ 2;\\ 3;\\ \\mathbf{3};\\ 4;\\ 4;\\ 4;\\ 5;\\ 5;\\ 5;\\ 6$$

- **Módusz** (leggyakoribb érték): $\\mathbf{2}$ (4-szer szerepel).
- **Medián** (a 15 adat közül a 8. elem): $\\mathbf{3}$.
- **Átlag:**
  $$\\frac{0 \\cdot 1 + 1 \\cdot 1 + 2 \\cdot 4 + 3 \\cdot 2 + 4 \\cdot 3 + 5 \\cdot 3 + 6 \\cdot 1}{15} = \\frac{48}{15} = \\mathbf{3{,}2}$$

Mivel $2 < 3 < 3{,}2$, a helyes sorrend: **módusz < medián < átlag**.`
    }
  }
};
