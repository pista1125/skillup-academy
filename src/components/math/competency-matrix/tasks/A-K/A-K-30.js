export default {
  id: 'A-K-30',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '3.2',
      title: 'Kincskereső útvonal',
      difficulty: 4,
      scenario: 'A kincskereső hajó a **H** pontból indul. Először **4 rácsnyit keletre**, majd **3 rácsnyit északra**, végül **2 rácsnyit nyugatra** hajózik.',
      question: 'Melyik szigetre érkezik a hajó?',
      visual: {
        type: 'treasureMap',
        gridW: 9,
        gridH: 7,
        start: {
          label: 'H',
          x: 2,
          y: 2
        },
        islands: [
          {
            label: 'A',
            x: 4,
            y: 5
          },
          {
            label: 'B',
            x: 6,
            y: 5
          },
          {
            label: 'C',
            x: 4,
            y: 1
          },
          {
            label: 'D',
            x: 8,
            y: 5
          }
        ]
      },
      options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
      answer: 'A sziget',
      keywords: ['égtájak', 'térkép', 'útvonal'],
      solution: `Kövesd lépésről lépésre a hajót az iránytű szerint (É fel, D le, K jobbra, Ny balra)!

1. Indulás: **H** pont (2. oszlop, 2. sor)
2. 4 rácsnyi **keletre** (jobbra): 2 + 4 = 6. oszlop, 2. sor
3. 3 rácsnyi **északra** (fel): 6. oszlop, 2 + 3 = 5. sor (itt van a B sziget)
4. 2 rácsnyi **nyugatra** (balra): 6 − 2 = 4. oszlop, 5. sor

Így a hajó az **A szigetre** érkezik.

*Vigyázz: aki az utolsó lépést elfelejti, a B szigetre jut!*`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '3.3',
      title: 'Irányok és koordináta',
      difficulty: 6,
      scenario: 'Egy futár a **(−2;1)** pontból **délkeletre** halad **3 egységet** (feltéve, hogy a délkelet +1 $x$, −1 $y$ irány egységvektor-nyi lépésekben).',
      question: 'Hova ér?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'S',
            x: -2,
            y: 1
          }
        ]
      },
      answer: '(1; −2)',
      keywords: ['égtájak', 'koordináta'],
      solution: `Délkeletre 3 lépés: $(+3; -3)$ eltolás.

$(-2; 1) + (3; -3) = (\\mathbf{1; -2})$.`
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '3.2',
      title: 'Mezőgazdasági drón hazatérése',
      difficulty: 6,
      scenario: 'Egy mezőgazdasági drón a $(0; 0)$ bázisról felszállva **600 m-t** repül keletre, majd **400 m-t** északra, ezután **300 m-t** keletre, végül **800 m-t** északra. A célponttól **egyenesen, légvonalban** tér vissza a bázisra. A drón sebessége **15 m/s**.',
      question: 'Mennyi idő alatt ér vissza a célponttól a bázisra?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 10,
        yMin: 0,
        yMax: 13,
        points: [
          {
            label: 'Bázis',
            x: 0,
            y: 0,
            color: '#0f172a'
          },
          {
            label: 'Cél',
            x: 9,
            y: 12,
            color: '#16a34a'
          }
        ],
        lines: [
          {
            x1: 0,
            y1: 0,
            x2: 6,
            y2: 0
          },
          {
            x1: 6,
            y1: 0,
            x2: 6,
            y2: 4
          },
          {
            x1: 6,
            y1: 4,
            x2: 9,
            y2: 4
          },
          {
            x1: 9,
            y1: 4,
            x2: 9,
            y2: 12
          },
          {
            x1: 9,
            y1: 12,
            x2: 0,
            y2: 0,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['1 perc 20 másodperc', '1 perc 40 másodperc', '2 perc 20 másodperc', '4 perc'],
      answer: '1 perc 40 másodperc',
      keywords: ['égtájak', 'Pitagorasz-tétel', 'sebesség és idő'],
      solution: `**1. Összes elmozdulás irányonként:**
- Keletre: $600 + 300 = 900\\text{ m}$.
- Északra: $400 + 800 = 1200\\text{ m}$.

**2. Visszaút légvonalban (Pitagorasz-tétel):**
$d = \\sqrt{900^2 + 1200^2} = \\sqrt{810\\,000 + 1\\,440\\,000} = \\sqrt{2\\,250\\,000} = 1500\\text{ m}$.

**3. A visszaút ideje:**
$t = 1500 : 15 = 100\\text{ s} = \\mathbf{1\\text{ perc } 40\\text{ másodperc}}$.

*A 2 perc 20 másodperc ($140\\text{ s}$) az odaút hosszával ($2100\\text{ m}$) számolt idő, a 4 perc pedig a teljes oda-vissza út ideje.*`
    }
  }
};
