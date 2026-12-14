export default {
  id: 'S-A-09',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '2.4',
      title: 'Kirándulás a kilátóhoz',
      difficulty: 4,
      scenario: 'Az osztály az **Iskolából** a **Parkon** át sétál a **Kilátóhoz**. Az Iskolától a Parkig **3**, a Parktól a Kilátóig **4** különböző ösvény vezet.',
      question: 'Hányféle különböző útvonalon juthatnak el az Iskolától a Kilátóig?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5,
        shapes: [
          {
            kind: 'line',
            from: [1.2, 2.6],
            to: [3.1, 3.9],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3.1, 3.9],
            to: [5, 2.6],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1.2, 2.6],
            to: [5, 2.6],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1.2, 2.6],
            to: [3.1, 1.3],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3.1, 1.3],
            to: [5, 2.6],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [5, 2.6],
            to: [6.9, 4.3],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [6.9, 4.3],
            to: [8.8, 2.6],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [5, 2.6],
            to: [6.9, 3.2],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [6.9, 3.2],
            to: [8.8, 2.6],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [5, 2.6],
            to: [6.9, 2],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [6.9, 2],
            to: [8.8, 2.6],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [5, 2.6],
            to: [6.9, 0.9],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [6.9, 0.9],
            to: [8.8, 2.6],
            color: '#16a34a'
          },
          {
            kind: 'point',
            at: [1.2, 2.6],
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [5, 2.6],
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [8.8, 2.6],
            color: '#0f172a'
          },
          {
            kind: 'text',
            at: [1.2, 0.4],
            text: 'Iskola',
            size: 13
          },
          {
            kind: 'text',
            at: [5, 0.4],
            text: 'Park',
            size: 13
          },
          {
            kind: 'text',
            at: [8.8, 0.4],
            text: 'Kilátó',
            size: 13
          }
        ]
      },
      options: ['7 útvonalon', '9 útvonalon', '12 útvonalon', '14 útvonalon'],
      answer: '12 útvonalon',
      keywords: ['útvonalak', 'gráf', 'szorzási szabály'],
      solution: `Bármelyik első szakaszt választjuk a **3** közül, a Parktól **4**-féleképpen mehetünk tovább.

Összesen: 3 · 4 = **12 útvonalon** juthatnak el a Kilátóig.

*Vigyázz: nem összeadni kell az ösvényeket (3 + 4 = 7), hanem szorozni!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '2.4',
      title: 'Úthálózat — lehetséges útvonalak',
      difficulty: 4,
      scenario: 'Az **A** városból a **C** városba csak a **B** városon keresztül lehet eljutni. A-ból B-be **3 út**, B-ből C-be **4 út** vezet.',
      question: 'Hányféleképpen lehet eljutni **A-ból C-be**?',
      visual: {
        type: 'treeDiagram',
        root: 'A → C',
        levels: [
          {
            label: 'A → B (út)',
            branches: ['1. út', '2. út', '3. út']
          },
          {
            label: 'B → C (út)',
            branches: ['a', 'b', 'c', 'd']
          }
        ]
      },
      options: ['7', '10', '12', '16'],
      answer: '12',
      keywords: ['gráf', 'utak', 'szorzási elv'],
      solution: `**Szorzási szabály:**

Minden A→B úthoz 4 B→C út tartozhat:

$$3 \\cdot 4 = \\mathbf{12}$$

**A helyes válasz: 12 útvonal.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '2.4',
      title: 'Kerékpártúra oda-vissza más úton',
      difficulty: 5,
      scenario: 'Almádi ($A$) és Csopak ($C$) között Balatonfüreden ($B$) át vezet a túraútvonal: $A$-ból $B$-be **3 különböző** kerékpárút, $B$-ből $C$-be **4 különböző** út vezet (lásd a fadiagramot). A csoport elteker $A$-ból $C$-be, majd vissza $A$-ba úgy, hogy **visszafelé egyik szakaszon sem** használja az odafelé választott utat.',
      question: 'Hányféle oda-vissza túraútvonalat választhat a csoport?',
      visual: {
        type: 'treeDiagram',
        root: 'A (Almádi)',
        levels: [
          {
            label: 'A → B',
            branches: ['Út 1', 'Út 2', 'Út 3']
          },
          {
            label: 'B → C',
            branches: ['a', 'b', 'c', 'd']
          }
        ]
      },
      options: ['24', '72', '120', '144'],
      answer: '72',
      keywords: ['eseménygráf', 'útvonalak', 'kombinatorika'],
      solution: `- **Odafelé ($A \\to B \\to C$):** $3 \\cdot 4 = 12$ útvonal (a fadiagram levelei).
- **Visszafelé ($C \\to B \\to A$):** a $C \\to B$ szakaszon az odafelé használt 1 út kiesik, így $4 - 1 = 3$ lehetőség marad; a $B \\to A$ szakaszon $3 - 1 = 2$ lehetőség marad. Ez $3 \\cdot 2 = 6$ visszaút.

Összesen:
$$12 \\cdot 6 = \\mathbf{72}$$

*A 144 akkor jönne ki, ha visszafelé bármelyik utat újra választhatnák ($12 \\cdot 12$), a 24 pedig összeadás ($12 + 12$) eredménye.*`
    }
  }
};
