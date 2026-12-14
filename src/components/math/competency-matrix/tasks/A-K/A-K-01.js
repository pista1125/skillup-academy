export default {
  id: 'A-K-01',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '3.1',
      title: 'Kincskereső kalózhajó',
      difficulty: 5,
      scenario: 'A kalózhajó (H) a térkép piros pontjáról indul. Először **7** rácsnyit hajózik **keletre**, majd **5** rácsnyit **északra**, utána **3** rácsnyit **nyugatra**, végül **1** rácsnyit **délre**.',
      question: 'Melyik szigethez érkezik meg a hajó?',
      visual: {
        type: 'treasureMap',
        gridW: 10,
        gridH: 8,
        start: {
          label: 'H',
          x: 1,
          y: 1
        },
        islands: [
          {
            label: 'A',
            x: 5,
            y: 5
          },
          {
            label: 'B',
            x: 7,
            y: 5
          },
          {
            label: 'C',
            x: 5,
            y: 3
          },
          {
            label: 'D',
            x: 3,
            y: 5
          }
        ]
      },
      options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
      answer: 'A sziget',
      keywords: ['égtájak', 'térkép', 'útvonal'],
      solution: `Kövessük lépésről lépésre a hajó útját a (1; 1) pontról!

- 7 rács keletre (jobbra): 1 + 7 = 8 → (8; 1)
- 5 rács északra (felfelé): 1 + 5 = 6 → (8; 6)
- 3 rács nyugatra (balra): 8 − 3 = 5 → (5; 6)
- 1 rács délre (lefelé): 6 − 1 = 5 → (5; 5)

Az (5; 5) helyen az **A sziget** van.

*Vigyázz: ha elfelejted az utolsó 1 lépést délre, még az A sziget fölött jársz.*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.1',
      title: 'Kincskereső térkép',
      difficulty: 7,
      scenario: `Egy térképen **négy sziget** van. A hajó az **A pontból indul**, és a következő utasításokat kapja:

1. Észak felé **3** mezőt
2. Kelet felé **4** mezőt
3. Dél felé **1** mezőt
4. Kelet felé **2** mezőt`,
      question: 'Melyik szigethez ér a hajó?',
      visual: {
        type: 'treasureMap',
        gridW: 10,
        gridH: 8,
        start: {
          x: 1,
          y: 2,
          label: 'A'
        },
        islands: [
          {
            x: 4,
            y: 4,
            label: '①'
          },
          {
            x: 7,
            y: 4,
            label: '②'
          },
          {
            x: 7,
            y: 1,
            label: '③'
          },
          {
            x: 9,
            y: 6,
            label: '④'
          }
        ]
      },
      options: ['①', '②', '③', '④'],
      answer: '②',
      keywords: ['koordináta-rendszer', 'tájékozódás', 'útvonal'],
      solution: `**Lépésről lépésre:**

- Kezdés A: (1; 2)
- É 3: (1; 5)
- K 4: (5; 5)
- D 1: (5; 4)
- K 2: (7; 4)

A végpont **(7; 4)** → **② sziget**.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '3.2',
      title: 'Szigettúra légvonalbeli visszaúttal',
      difficulty: 6,
      scenario: 'Egy balatoni vitorláskirándulás térképén **1 rácsegység = 250 m**. A hajó az $A(1; 2)$ kikötőből indul, először a $B(5; 2)$ bólyához, majd a $C(5; 5)$ szigethez vitorlázik, végül **légvonalban** egyenesen visszatér az $A$ kikötőbe. A hajó átlagsebessége **6 km/h**, és a $B$, illetve a $C$ pontnál **10–10 percet** pihennek.',
      question: 'Összesen hány perc alatt ér vissza a hajó az $A$ kikötőbe?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 7,
        yMin: 0,
        yMax: 7,
        points: [
          {
            label: 'A',
            x: 1,
            y: 2,
            color: '#16a34a'
          },
          {
            label: 'B',
            x: 5,
            y: 2,
            color: '#2563eb'
          },
          {
            label: 'C',
            x: 5,
            y: 5,
            color: '#ef4444'
          }
        ],
        lines: [
          {
            x1: 1,
            y1: 2,
            x2: 5,
            y2: 2,
            color: '#2563eb'
          },
          {
            x1: 5,
            y1: 2,
            x2: 5,
            y2: 5,
            color: '#2563eb'
          },
          {
            x1: 5,
            y1: 5,
            x2: 1,
            y2: 2,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['30 perc', '40 perc', '50 perc', '55 perc'],
      answer: '50 perc',
      keywords: ['koordináta-rendszer', 'Pitagorasz-tétel', 'méretarány', 'időszámítás'],
      solution: `**Szakaszok hossza rácsegységben:**
- $AB = 5 - 1 = 4$ egység,
- $BC = 5 - 2 = 3$ egység,
- $CA$ (Pitagorasz-tétel): $\\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = 5$ egység.

**Teljes út:** $(4 + 3 + 5) \\cdot 250\\text{ m} = 12 \\cdot 250 = 3000\\text{ m} = 3\\text{ km}$.

**Menetidő:** $\\dfrac{3}{6} = 0{,}5\\text{ óra} = 30\\text{ perc}$.

**Két pihenővel együtt:** $30 + 2 \\cdot 10 = \\mathbf{50\\text{ perc}}$.

*A 30 perc a két pihenő nélküli menetidő, az 55 perc pedig akkor jön ki, ha a visszaútra is $4 + 3 = 7$ egységet számolunk légvonal helyett.*`
    }
  }
};
