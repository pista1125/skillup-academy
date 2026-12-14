export default {
  id: 'S-K-14',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Utak az iskolába',
      difficulty: 5,
      scenario: 'Gergő **Otthonról** a **Parkon** át mehet az **Iskolába**: a Parkig 3 ösvény, onnan az Iskoláig 2 ösvény vezet. Ezen kívül van 1 közvetlen zöld bicikliút is Otthonról az Iskolába, amely elkerüli a Parkot.',
      question: 'Hány különböző útvonalon juthat el Gergő **Otthonról az Iskolába** (mindig előre haladva)?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5,
        grid: false,
        shapes: [
          {
            kind: 'line',
            from: [1, 2.8],
            to: [3, 4.1],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3, 4.1],
            to: [5, 2.8],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1, 2.8],
            to: [5, 2.8],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1, 2.8],
            to: [3, 1.5],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [3, 1.5],
            to: [5, 2.8],
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [5, 2.8],
            to: [7, 3.9],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [7, 3.9],
            to: [9, 2.8],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [5, 2.8],
            to: [7, 1.7],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [7, 1.7],
            to: [9, 2.8],
            color: '#f59e0b'
          },
          {
            kind: 'line',
            from: [1, 2.8],
            to: [5, 0.5],
            color: '#16a34a',
            dashed: true
          },
          {
            kind: 'line',
            from: [5, 0.5],
            to: [9, 2.8],
            color: '#16a34a',
            dashed: true
          },
          {
            kind: 'point',
            at: [1, 2.8],
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [5, 2.8],
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [9, 2.8],
            color: '#0f172a'
          },
          {
            kind: 'text',
            at: [1, 3.5],
            text: 'Otthon',
            size: 12
          },
          {
            kind: 'text',
            at: [5, 3.5],
            text: 'Park',
            size: 12
          },
          {
            kind: 'text',
            at: [9, 3.5],
            text: 'Iskola',
            size: 12
          },
          {
            kind: 'text',
            at: [5, 0.15],
            text: 'Bicikliút',
            size: 11,
            color: '#16a34a'
          }
        ]
      },
      options: ['5 útvonalon', '6 útvonalon', '7 útvonalon', '8 útvonalon'],
      answer: '7 útvonalon',
      keywords: ['útvonal', 'gráf', 'összeszámlálás'],
      solution: `Bontsuk két esetre az utakat!

1. **A Parkon át:** a 3 első ösvény mindegyikét összeköthetjük a 2 második ösvény bármelyikével → 3 · 2 = **6 útvonal**.
2. **A Parkot elkerülve:** a közvetlen zöld bicikliút még **1 útvonal**.

Összesen: 6 + 1 = **7 útvonal**.

*Vigyázz: a 3 és a 2 ösvényt össze kell szorozni (3 · 2 = 6), nem összeadni, a külön bicikliutat viszont hozzáadjuk!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Útválasztás gráfon',
      difficulty: 6,
      scenario: 'Egy hálózatban **A**-ból indulva 2 él vezet **B** és **C** felé, majd **B**-ből 3, **C**-ből 2 él vezet **D**-be.',
      question: 'Hányféleképpen juthatunk **A**-ból **D**-be?',
      visual: {
        type: 'treeDiagram',
        root: 'A',
        levels: [
          {
            label: '1. lépés',
            branches: ['B', 'C']
          },
          {
            label: '2. lépés',
            branches: ['D', 'D', 'D']
          }
        ]
      },
      options: ['3', '5', '6', '7'],
      answer: '5',
      keywords: ['gráf', 'utak', 'összeadás'],
      solution: `**A→B→D:** $3$ út.

**A→C→D:** $2$ út.

Összesen: $3 + 2 = \\mathbf{5}$.

**A helyes válasz: 5.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Túraútvonalak a kilátóhoz',
      difficulty: 6,
      scenario: 'Az ábrán látható egyirányú túraútvonal-hálózaton az **A** kiindulópontból az **E** kilátóba szeretnénk eljutni, kizárólag a nyilak irányát követve.',
      question: 'Hány különböző útvonalon juthatunk el **A**-ból **E**-be?',
      visual: {
        type: 'figure',
        width: 11,
        height: 6,
        shapes: [
          {
            kind: 'line',
            from: [1, 3],
            to: [3.7, 4.85],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1, 3],
            to: [3.65, 3],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [1, 3],
            to: [3.7, 1.15],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [4, 5],
            to: [4, 3.35],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [4, 5],
            to: [6.65, 4.55],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [4, 1],
            to: [4, 2.65],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [4, 1],
            to: [6.65, 1.45],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [4, 3],
            to: [6.7, 4.35],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [4, 3],
            to: [6.7, 1.65],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [7, 4.5],
            to: [7, 1.85],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [7, 4.5],
            to: [9.7, 3.15],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'line',
            from: [7, 1.5],
            to: [9.7, 2.85],
            arrow: true,
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [1, 3],
            label: 'A',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [4, 5],
            label: 'B',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [4, 3],
            label: 'C',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [4, 1],
            label: 'D',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [7, 4.5],
            label: 'F',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [7, 1.5],
            label: 'G',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [10, 3],
            label: 'E',
            color: '#16a34a'
          }
        ]
      },
      options: ['8', '10', '12', '16'],
      answer: '12',
      keywords: ['irányított gráf', 'utak összeszámlálása', 'kombinatorika'],
      solution: `Számoljuk meg lépésről lépésre, hány úton juthatunk el az egyes csomópontokba (a beérkező nyilak kezdőpontjainak értékeit összeadva):

- $A = 1$
- $B = 1$ (csak $A$-ból)
- $D = 1$ (csak $A$-ból)
- $C = A + B + D = 1 + 1 + 1 = 3$
- $F = B + C = 1 + 3 = 4$
- $G = D + C + F = 1 + 3 + 4 = 8$
- $E = F + G = 4 + 8 = \\mathbf{12}$

*A 8 akkor jönne ki, ha elfelejtenénk az $F \\to G$ lefelé mutató összekötő utat.*`
    }
  }
};
