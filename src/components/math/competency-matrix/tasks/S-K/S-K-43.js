export default {
  id: 'S-K-43',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '3.2',
      title: 'Futóverseny sorrendje',
      difficulty: 6,
      scenario: `Négy barát (**Gábor, Helga, Imre, Jázmin**) futóversenyen indult, holtverseny nem volt.
- Gábor hamarabb ért célba, mint Jázmin, de később, mint Helga.
- Imre nem lett első, és nem lett utolsó sem.
- Imre közvetlenül Jázmin előtt ért célba.`,
      question: 'Ki ért célba a **második** helyen?',
      options: ['Gábor', 'Helga', 'Imre', 'Jázmin'],
      answer: 'Gábor',
      keywords: ['logika', 'sorbarendezés', 'feltételek'],
      solution: `Következtessünk lépésről lépésre!
1. Az első mondat szerint a sorrend hármójuk között: **Helga**, utána **Gábor**, utána **Jázmin**.
2. A harmadik mondat szerint **Imre** is Jázmin előtt végzett. Így Jázmin előtt mindhárom társa ott van, tehát **Jázmin a 4. (utolsó)**.
3. Mivel Imre közvetlenül Jázmin előtt ért célba, **Imre a 3.** (ez teljesíti azt is, hogy nem első és nem utolsó).
4. Az első két helyen Helga és Gábor van, Helga hamarabb ért be → **1. Helga, 2. Gábor**.

A második helyen **Gábor** ért célba.

*Vigyázz: ha nem veszed észre, hogy Jázmin előtt mindhárom gyerek célba ért, könnyű Imrét a 2. helyre tenni!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.2',
      title: 'Ki a tettes? — több állítás',
      difficulty: 6,
      scenario: `Négy diák — **András, Bea, Csongor, Dóri** — közül **pontosan egy** törte el a kémcsövet. Az alábbiakat állították, és tudjuk, hogy **pontosan ketten mondtak igazat**.

- András: „Csongor volt."
- Bea: „Nem én voltam."
- Csongor: „András hazudik."
- Dóri: „Bea volt."`,
      question: 'Ki törte el a kémcsövet?',
      options: ['András', 'Bea', 'Csongor', 'Dóri'],
      answer: 'Bea',
      keywords: ['logika', 'igaz-hamis', 'kizárásos'],
      solution: `**Vegyük észre:** András és Csongor állításai **ellentmondóak** → **pontosan egyikük** mondott igazat.

Mivel összesen két igaz állítás van, a másik igaz állítás **Bea** vagy **Dóri** volt.

**Próba — „Bea volt":**

- András ($\\Rightarrow$ Csongor volt) → HAMIS.
- Bea ($\\Rightarrow$ nem én voltam) → HAMIS.
- Csongor ($\\Rightarrow$ András hazudik) → **IGAZ**.
- Dóri ($\\Rightarrow$ Bea volt) → **IGAZ**.

**Pontosan 2 igaz ✓** → a tettes **Bea**.

**A helyes válasz: Bea.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.5',
      title: 'Két osztály összevont átlaga',
      difficulty: 6,
      scenario: 'A táblázat a két nyolcadik osztály matematika-témazárójának átlagát mutatja. Egy diák így számolja ki az évfolyam átlagát: $\\frac{3{,}6 + 4{,}1}{2} = 3{,}85$.',
      question: 'Mennyi az évfolyam **valódi átlaga**, és mi a helyes indoklás?',
      visual: {
        type: 'table',
        caption: 'Matematika-témazáró eredmények',
        headers: ['Osztály', 'Létszám (fő)', 'Osztályátlag'],
        rows: [
          ['8.a', '20', '3,6'],
          ['8.b', '30', '4,1']
        ]
      },
      options: [
        '3,9 — mert a nagyobb létszámú 8.b osztály nagyobb súllyal számít.',
        '3,85 — mert két osztály átlagának átlaga mindig egyenlő a közös átlaggal.',
        '3,8 — mert a kisebb létszámú 8.a osztály átlaga jobban lehúzza az eredményt.',
        '3,95 — mert a 8.b-ben 10 fővel többen vannak, így 0,1-del nő az átlag.'
      ],
      answer: '3,9 — mert a nagyobb létszámú 8.b osztály nagyobb súllyal számít.',
      keywords: ['súlyozott átlag', 'csoportátlag', 'indoklás'],
      solution: `Eltérő létszámú csoportok átlagát nem szabad egyszerűen elátlagolni — az összes jegy összegét kell elosztani az összlétszámmal (**súlyozott átlag**):

- 8.a jegyeinek összege: $20 \\cdot 3{,}6 = 72$.
- 8.b jegyeinek összege: $30 \\cdot 4{,}1 = 123$.
- Összesen: $72 + 123 = 195$, összlétszám: $20 + 30 = 50$ fő.

$$\\text{Évfolyamátlag} = \\frac{195}{50} = \\mathbf{3{,}9}.$$

*Mivel a 8.b osztály létszáma nagyobb ($30 > 20$), a közös átlag közelebb esik a $4{,}1$-hez, mint a $3{,}6$-hoz.*`
    }
  }
};
