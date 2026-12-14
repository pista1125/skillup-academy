export default {
  id: 'A-K-10',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '3.3',
      title: 'Séta a pékségen át a könyvtárba',
      difficulty: 6,
      scenario: 'A városrész térképén minden kis négyzet oldala **100 m** hosszú utcaszakasz. Anna az Iskolától (I) a Pékségen (P) át elsétál a Könyvtárba (K), mindig csak a rácsvonalak mentén, a legrövidebb úton.',
      question: 'Hány métert sétál Anna összesen?',
      visual: {
        type: 'figure',
        width: 7,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'point',
            at: [1, 1],
            label: 'I (Iskola)',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [4, 1],
            label: 'P (Pékség)',
            color: '#d97706'
          },
          {
            kind: 'point',
            at: [6, 4],
            label: 'K (Könyvtár)',
            color: '#16a34a'
          }
        ]
      },
      options: ['600 m', '700 m', '800 m', '900 m'],
      answer: '800 m',
      keywords: ['rács', 'útvonal', 'hosszúság'],
      solution: `Számoljuk meg a legrövidebb utat szakaszonként a rácsvonalakon!

- **Iskola → Pékség:** (1; 1)-től (4; 1)-ig 3 lépés jobbra → **300 m**.
- **Pékség → Könyvtár:** (4; 1)-től (6; 4)-ig 2 lépés jobbra és 3 lépés felfelé → 2 + 3 = 5 lépés → **500 m**.

Összesen: 300 + 500 = **800 m**.

*Mindegy, hogy a pékség után előbb jobbra vagy előbb felfelé fordul Anna, a legrövidebb út mindenképp 5 rácsnyi.*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'Többlépcsős útvonal',
      difficulty: 6,
      scenario: `Egy futár a **(0;0)** pontból indul:

1. 5 egység **észak**
2. 3 egység **kelet**
3. 2 egység **dél**
4. 4 egység **kelet**
5. 1 egység **észak**`,
      question: 'Hol lesz a futár, és milyen irányban van a kiindulóponthoz képest?',
      visual: {
        type: 'compass',
        center: 'S',
        points: [
          {
            label: 'V',
            direction: 'NE'
          }
        ]
      },
      answer: '(7; 4); északkeletre',
      keywords: ['útvonal', 'égtájak', 'koordináta'],
      solution: `**Lépésenként:**

- $(0;0)\\to(0;5)$
- $(0;5)\\to(3;5)$
- $(3;5)\\to(3;3)$
- $(3;3)\\to(7;3)$
- $(7;3)\\to(\\mathbf{7;4})$

Végpont $(7;4)$: $x>0, y>0$ → **északkeletre**.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '3.2',
      title: 'Raktári robot körútja',
      difficulty: 6,
      scenario: `Egy raktári robot a $(0; 0)$ töltőállomásról indul, és a következő parancsokat hajtja végre (1 egység = 1 m):

1. **9 m** keletre, 2. **4 m** északra, 3. **1 m** nyugatra, 4. **2 m** északra.

A $P$ célpontból a robot egyenesen, **légvonalban** tér vissza a $(0; 0)$ töltőállomásra. A robot végig **0,5 m/s** egyenletes sebességgel halad.`,
      question: 'Hány másodpercig tart a teljes körút?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 10,
        yMin: 0,
        yMax: 7,
        points: [
          {
            label: 'Start',
            x: 0,
            y: 0,
            color: '#16a34a'
          },
          {
            label: 'P',
            x: 8,
            y: 6,
            color: '#ef4444'
          }
        ],
        lines: [
          {
            x1: 0,
            y1: 0,
            x2: 9,
            y2: 0,
            color: '#2563eb'
          },
          {
            x1: 9,
            y1: 0,
            x2: 9,
            y2: 4,
            color: '#2563eb'
          },
          {
            x1: 9,
            y1: 4,
            x2: 8,
            y2: 4,
            color: '#2563eb'
          },
          {
            x1: 8,
            y1: 4,
            x2: 8,
            y2: 6,
            color: '#2563eb'
          },
          {
            x1: 8,
            y1: 6,
            x2: 0,
            y2: 0,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['13 s', '20 s', '52 s', '60 s'],
      answer: '52 s',
      keywords: ['koordináta-rendszer', 'Pitagorasz-tétel', 'sebesség'],
      solution: `**A $P$ célpont koordinátái:**
$x = 9 - 1 = 8$, $y = 4 + 2 = 6$, tehát $P(8; 6)$.

**Odaút hossza:** $9 + 4 + 1 + 2 = 16\\text{ m}$.

**Visszaút légvonalban:** $\\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\text{ m}$.

**Teljes út:** $16 + 10 = 26\\text{ m}$.

**Idő:** $t = \\dfrac{26}{0{,}5} = \\mathbf{52\\text{ s}}$.

*A 13 s a 0,5-del való szorzás (osztás helyett), a 20 s csak a visszaút ideje, a 60 s pedig légvonal helyett $8 + 6 = 14\\text{ m}$-es visszaúttal számol.*`
    }
  }
};
