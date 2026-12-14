export default {
  id: 'A-K-50',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '3.4',
      title: 'Pont tükrözése a rácson',
      difficulty: 7,
      scenario: 'A négyzethálón a piros szaggatott egyenes a tükörtengely (a **4-es** oszlop vonalán fut). A **P(1; 3)** pontot tükrözzük erre a tengelyre, így kapjuk a **P\'** pontot.',
      question: 'Mi a **P\'** pont jelzőszáma?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 6,
        points: [
          {
            label: 'P',
            x: 1,
            y: 3
          }
        ],
        lines: [
          {
            x1: 4,
            y1: 0,
            x2: 4,
            y2: 6,
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['(7; 3)', '(5; 3)', '(3; 7)', '(7; 4)'],
      answer: '(7; 3)',
      keywords: ['tükrözés', 'jelzőszám', 'helymeghatározás'],
      solution: `Tükrözéskor a tükörkép ugyanolyan távol van a tengelytől, csak a másik oldalon, és ugyanabban a magasságban marad!

- A **P** pont az 1-es oszlopban, a tengely a 4-es oszlopban van → távolságuk 4 − 1 = **3 egység**.
- A tengelytől 3 egységgel jobbra: 4 + 3 = **7-es oszlop**.
- A magasság (második jelzőszám) változatlanul **3** marad.

A tükörkép jelzőszáma tehát **(7; 3)**.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.5',
      title: 'Háromszög tükrözése koordinátarendszerben',
      difficulty: 7,
      scenario: `A koordinátarendszerben adott egy háromszög:

- $A(2; 1)$, $B(5; 1)$, $C(4; 4)$.

A háromszöget az $x$-tengelyre tükrözzük, majd az eredményt **2 egységgel felfelé** eltoljuk.`,
      question: 'Milyen koordinátájú lesz a $C$ csúcs képe a két lépés után?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 7,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'A',
            x: 2,
            y: 1
          },
          {
            label: 'B',
            x: 5,
            y: 1
          },
          {
            label: 'C',
            x: 4,
            y: 4
          }
        ]
      },
      options: ['(4; −2)', '(4; 2)', '(4; −6)', '(−4; 4)'],
      answer: '(4; −2)',
      keywords: ['tükrözés', 'eltolás', 'koordináta'],
      solution: `**1. lépés — tükrözés az $x$-tengelyre:** $(x;\\,y) \\to (x;\\,-y)$.

- $C(4;\\,4) \\to C'(4;\\,-4)$.

**2. lépés — eltolás +2 függőlegesen:** $(x;\\,y) \\to (x;\\,y+2)$.

- $C'(4;\\,-4) \\to C''(4;\\,-2)$.

**Végső: $C'' = (4;\\,-2)$.**`
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '3.5',
      title: 'Kockaépítmény nézetei és felszíne',
      difficulty: 7,
      scenario: 'Az ábrán látható építményt **1 cm** élű egységkockákból ragasztották össze (a hátsó oszlopokban nincs rejtett üreg, minden kocka alá van támasztva).',
      question: 'Melyik állítás **hamis** az építményről?',
      visual: {
        type: 'cubeStack',
        heights: [
          [3, 2, 1],
          [2, 1, 0]
        ],
        front: true,
        label: '1 kis kocka éle: 1 cm'
      },
      options: [
        'Az építmény pontosan 9 egységkockából áll.',
        'A legkisebb befoglaló téglatest kitöltéséhez még 9 kockára van szükség.',
        'Az építmény teljes felszíne (az alját is beleértve) 32 cm².',
        'Az elölnézeti és a felülnézeti képe azonos területű.'
      ],
      answer: 'Az elölnézeti és a felülnézeti képe azonos területű.',
      keywords: ['kockaépítmény', 'nézetek', 'felszín', 'befoglaló test'],
      solution: `Olvassuk le az oszlopok magasságát (hátsó sor: 3, 2, 1; első sor: 2, 1, 0):

- **Kockák száma:** $3 + 2 + 1 + 2 + 1 + 0 = 9$ db (igaz).
- **Befoglaló téglatest:** $3 \\times 2 \\times 3 = 18$ kocka, így még $18 - 9 = 9$ kocka hiányzik (igaz).
- **Nézetek területe:**
  - Felülnézet: 5 négyzet ($5\\text{ cm}^2$).
  - Elölnézet: oszloponként a legmagasabbak: $3 + 2 + 1 = 6$ négyzet ($6\\text{ cm}^2$).
  - Oldalnézet: soronként a legmagasabbak: $3 + 2 = 5$ négyzet ($5\\text{ cm}^2$).
- **Teljes felszín:** mivel minden sorban és oszlopban lépcsőzetesen csökken a magasság (nincs belső völgy), a felszín a három nézet összegének kétszerese: $2 \\cdot (5 + 6 + 5) = 32\\text{ cm}^2$ (igaz).

Az elölnézet ($6\\text{ cm}^2$) és a felülnézet ($5\\text{ cm}^2$) tehát **nem** azonos területű — ez az állítás **hamis**.`
    }
  }
};
