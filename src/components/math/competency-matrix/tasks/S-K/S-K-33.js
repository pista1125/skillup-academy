export default {
  id: 'S-K-33',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Kerékpárutak a fagyizóig',
      difficulty: 6,
      scenario: 'Az iskolától a parkig **3** kerékpárút, a parktól a tópartig **2** út, a tóparttól a fagyizóig pedig **2** sétány vezet. A parktól a fagyizóig van **1** közvetlen rövidítő út is, amely nem érinti a tópartot.',
      question: 'Hány különböző útvonalon juthat el Bori az iskolától a fagyizóig, ha végig előre halad?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5,
        shapes: [
          {
            kind: 'line',
            from: [1, 2.5],
            to: [2.5, 3.6],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [2.5, 3.6],
            to: [4, 2.5],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1, 2.5],
            to: [4, 2.5],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1, 2.5],
            to: [2.5, 1.4],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [2.5, 1.4],
            to: [4, 2.5],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [4, 2.5],
            to: [5.2, 3.3],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [5.2, 3.3],
            to: [6.5, 2.5],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [4, 2.5],
            to: [5.2, 1.7],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [5.2, 1.7],
            to: [6.5, 2.5],
            color: '#16a34a'
          },
          {
            kind: 'line',
            from: [6.5, 2.5],
            to: [7.8, 3.3],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [7.8, 3.3],
            to: [9, 2.5],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [6.5, 2.5],
            to: [7.8, 1.7],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [7.8, 1.7],
            to: [9, 2.5],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [4, 2.5],
            to: [6.5, 0.7],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'line',
            from: [6.5, 0.7],
            to: [9, 2.5],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'point',
            at: [1, 2.5],
            label: 'Iskola',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [4, 2.5],
            label: 'Park',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [6.5, 2.5],
            label: 'Tópart',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [9, 2.5],
            label: 'Fagyizó',
            color: '#ef4444'
          }
        ]
      },
      options: ['8 útvonal', '12 útvonal', '13 útvonal', '15 útvonal'],
      answer: '15 útvonal',
      keywords: ['eseménygráf', 'útvonalak', 'szorzási szabály'],
      solution: `Bontsuk két esetre aszerint, hogy Bori érinti-e a tópartot!

1. **A tóparton át:** Iskola → Park (3) → Tópart (2) → Fagyizó (2):
   3 · 2 · 2 = **12 útvonal**.
2. **A rövidítő úton:** Iskola → Park (3) → Fagyizó közvetlenül (1):
   3 · 1 = **3 útvonal**.

Összesen: 12 + 3 = **15 útvonal**.

*Vigyázz: a rövidítő út eléréséhez is 3-féleképpen juthat el a parkig, ezért nem 12 + 1 = 13, hanem 12 + 3 = 15!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Városi közlekedés — utak',
      difficulty: 7,
      scenario: 'Egy útvonaltervező szerint **A→B**-be 2, **B→C**-be 3, **C→D**-be 2 különböző járat indul naponta.',
      question: 'Hányféleképpen juthatunk **A→B→C→D** útvonalon?',
      options: ['7', '8', '10', '12'],
      answer: '12',
      keywords: ['szorzási elv', 'utak'],
      solution: `**Szorzási elv:** $2 \\cdot 3 \\cdot 2 = \\mathbf{12}$.

**A helyes válasz: 12.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Úthálózat lezárt kereszteződéssel',
      difficulty: 6,
      scenario: 'Egy városrész téglalap alakú utcahálózatán az $A$ pontból a $B$ pontba szeretnénk eljutni úgy, hogy minden lépésben csak **jobbra (keletre) vagy felfelé (északra)** haladhatunk. A $K$ kereszteződés útjavítás miatt **le van zárva**, azon nem haladhatunk át.',
      question: 'Hány különböző legrövidebb útvonal vezet $A$-ból $B$-be $K$ kikerülésével?',
      visual: {
        type: 'figure',
        width: 3,
        height: 2,
        grid: true,
        shapes: [
          {
            kind: 'point',
            at: [0, 0],
            label: 'A',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [3, 2],
            label: 'B',
            color: '#16a34a'
          },
          {
            kind: 'point',
            at: [1, 1],
            label: 'K (lezárva)',
            color: '#ef4444'
          }
        ]
      },
      options: ['4', '5', '6', '10'],
      answer: '4',
      keywords: ['úthálózat', 'gráf', 'utak száma', 'komplementer'],
      solution: `**1. Összes legrövidebb út $A$-ból $B$-be** ($3$ jobbra, $2$ fel — összesen $5$ lépés):
$$\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10 \\text{ út.}$$

**2. A tiltott $K$ ponton áthaladó utak:**
- $A \\to K$ ($1$ jobbra, $1$ fel): $2$ út.
- $K \\to B$ ($2$ jobbra, $1$ fel): $\\binom{3}{1} = 3$ út.
- Együtt: $2 \\cdot 3 = 6$ tiltott út.

**3. Megengedett utak:** $10 - 6 = \\mathbf{4}$ út.

*A 6 a tiltott utak száma, az 5 pedig akkor jön ki, ha a két szakasz útjait összeszorzás helyett összeadjuk ($2 + 3 = 5$).*`
    }
  }
};
