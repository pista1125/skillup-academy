export default {
  id: 'A-T-16',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Hajóút a kincses térképen',
      difficulty: 3,
      scenario: 'A térképen a hajó a piros **H** pontról indul. Először **3 négyzetet megy keletre**, majd **2 négyzetet északra**.',
      question: 'Melyik szigethez érkezik a hajó?',
      visual: {
        type: 'treasureMap',
        gridW: 7,
        gridH: 5,
        start: {
          x: 2,
          y: 1,
          label: 'H'
        },
        islands: [
          {
            x: 5,
            y: 1,
            label: 'A'
          },
          {
            x: 5,
            y: 3,
            label: 'B'
          },
          {
            x: 2,
            y: 3,
            label: 'C'
          },
          {
            x: 4,
            y: 3,
            label: 'D'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['égtájak', 'térkép', 'útvonal'],
      solution: `A **H** ponttól:
- **3 lépés keletre** (jobbra) az **A** szigethez vezet,
- onnan **2 lépés északra** (felfelé) a **B** szigethez jutunk.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Rajzterem koordinátái',
      difficulty: 2,
      scenario: 'A rajzterem padlójára koordináta-rendszert rajzoltak. Három állvány van: **F(2; 1)**, **K(4; 3)** és **R(1; 4)**.',
      question: 'Melyik állvány van a **legmagasabban** (legnagyobb $y$-koordináta)?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 6,
        points: [
          {
            label: 'F',
            x: 2,
            y: 1
          },
          {
            label: 'K',
            x: 4,
            y: 3
          },
          {
            label: 'R',
            x: 1,
            y: 4
          }
        ]
      },
      options: ['F', 'K', 'R', 'Mindhárom azonos magasságban'],
      answer: 'R',
      keywords: ['koordináta', 'leolvasás'],
      solution: `A $y$-koordináta a **függőleges** helyzetet adja meg: minél nagyobb, annál magasabban van.

- F: $y = 1$
- K: $y = 3$
- **R: $y = 4$** ← legnagyobb

A helyes válasz: **R**.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '1.6',
      title: 'Mérőpontok koordinátái',
      difficulty: 2,
      scenario: 'Egy meteorológiai térképen négy mérőpontot ($P, Q, R, S$) jelöltek meg a koordináta-rendszerben.',
      question: 'Melyik mérőpontnak a **legkisebb** az $x$-koordinátája?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 4,
        yMin: -5,
        yMax: 3,
        points: [
          {
            label: 'P',
            x: -4,
            y: 1
          },
          {
            label: 'Q',
            x: -2,
            y: -4
          },
          {
            label: 'R',
            x: 1,
            y: -3
          },
          {
            label: 'S',
            x: 3,
            y: 2
          }
        ]
      },
      options: ['P', 'Q', 'R', 'S'],
      answer: 'P',
      keywords: ['koordináta-rendszer', 'negatív számok', 'x-koordináta'],
      solution: `Olvassuk le a pontok $x$-koordinátáit (az első számot):
- $P(-4; 1) \\Rightarrow x = -4$,
- $Q(-2; -4) \\Rightarrow x = -2$,
- $R(1; -3) \\Rightarrow x = 1$,
- $S(3; 2) \\Rightarrow x = 3$.

A legkisebb $x$-koordináta a $-4$ (a legbalrább lévő pont), tehát a **P** mérőpont.

*A Q pontnak az $y$-koordinátája a legkisebb ($-4$), de a kérdés az $x$-koordinátára vonatkozott.*`
    }
  }
};
