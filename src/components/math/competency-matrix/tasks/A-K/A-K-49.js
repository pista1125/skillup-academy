export default {
  id: 'A-K-49',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Tükrözött alakzat kerülete',
      difficulty: 6,
      scenario: 'A négyzethálóra egy szimmetrikus alakzat **bal felét** rajzoltuk le. A piros szaggatott vonal a tükörtengely. Egy kis négyzet oldala **1 cm**.',
      question: 'Hány **cm** lesz a **teljes** (tükrözéssel kiegészített) alakzat **kerülete**?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [4, 1],
              [2, 1],
              [2, 2],
              [1, 2],
              [1, 4],
              [2, 4],
              [2, 5],
              [4, 5]
            ],
            fill: '#ddd6fe',
            stroke: '#5b21b6'
          },
          {
            kind: 'line',
            from: [4, 0],
            to: [4, 6],
            color: '#ef4444',
            dashed: true,
            width: 2
          }
        ]
      },
      options: ['14 cm', '20 cm', '24 cm', '28 cm'],
      answer: '20 cm',
      keywords: ['tükrözés', 'szimmetria', 'kerület'],
      solution: `Számoljuk meg a bal fél **külső** határvonalának hosszát (a piros tükörtengelyt ne számoljuk bele, mert az a teljes alakzat belsejébe kerül)!

- Alul: 2 cm
- Lépcsőn felfelé: 1 + 1 + 2 + 1 + 1 = 6 cm
- Felül: 2 cm
- Bal fél külső vonala együtt: 2 + 6 + 2 = **10 cm**.

A jobb fél ennek pontos tükörképe, tehát az is **10 cm**.
A teljes alakzat kerülete: 10 + 10 = **20 cm**.

*Vigyázz: ha a piros tengely 4 cm-es szakaszát is beleszámolnád mindkét félnél, 28 cm-t kapnál!*`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Labirintus — szimmetria',
      difficulty: 6,
      scenario: `Egy négyzet alakú labirintus **bal fele** látható:

- folyosók pontjai: $(1;1)$, $(1;2)$, $(1;3)$, $(2;3)$, $(3;3)$.

A labirintus a **függőleges középtengelyre** szimmetrikus.`,
      question: 'Hány pontból áll a **teljes** labirintus folyosója, ha a tengelyen is megőrizzük az ott lévő pontot?',
      visual: {
        type: 'symmetryHalf',
        axis: 'y',
        halfPoints: [
          {
            x: 1,
            y: 1
          },
          {
            x: 1,
            y: 2
          },
          {
            x: 1,
            y: 3
          },
          {
            x: 2,
            y: 3
          },
          {
            x: 3,
            y: 3
          }
        ]
      },
      options: ['5', '8', '9', '10'],
      answer: '9',
      keywords: ['szimmetria', 'tengely', 'tükrözés'],
      solution: `A tengely az $x = 3$-nál van (középen). Minden pontot tükrözünk ide: $(x;y) \\to (6-x;\\,y)$.

- $(1;1) \\to (5;1)$ (új)
- $(1;2) \\to (5;2)$ (új)
- $(1;3) \\to (5;3)$ (új)
- $(2;3) \\to (4;3)$ (új)
- $(3;3) \\to (3;3)$ — **a tengelyen**, nem duplikálódik.

Új pontok: **4**, eredeti: **5**, összesen: $5 + 4 = \\mathbf{9}$.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Öntözőfej által locsolt gyep',
      difficulty: 6,
      scenario: 'Egy kerti automata öntözőfej a gyep sarkából **120°**-os szögben, legfeljebb **6 m** távolságra szórja a vizet (körcikk alakban). A locsolt rész teljes szegélyét (a két egyenes sugarat és a körívet is) műanyag gyepszegéllyel veszik körül. ($\\pi \\approx 3{,}14$)',
      question: 'Mekkora a locsolt **terület**, és milyen hosszú **gyepszegély** szükséges?',
      visual: {
        type: 'figure',
        width: 9,
        height: 6,
        shapes: [
          {
            kind: 'sector',
            c: [4.5, 1.2],
            r: 3.8,
            start: 30,
            end: 150,
            fill: '#bbf7d0',
            stroke: '#15803d'
          },
          {
            kind: 'point',
            at: [4.5, 1.2],
            color: '#0284c7'
          },
          {
            kind: 'text',
            at: [4.5, 2.3],
            text: '120°',
            size: 14,
            color: '#166534'
          },
          {
            kind: 'dim',
            from: [4.5, 1.2],
            to: [7.79, 3.1],
            text: 'r = 6 m',
            offset: -0.45
          }
        ]
      },
      options: [
        'T = 37,68 m², szegély = 24,56 m',
        'T = 37,68 m², szegély = 12,56 m',
        'T = 113,04 m², szegély = 37,68 m',
        'T = 18,84 m², szegély = 18,56 m'
      ],
      answer: 'T = 37,68 m², szegély = 24,56 m',
      keywords: ['körcikk', 'körív', 'terület', 'kerület'],
      solution: `A $120^\\circ$-os körcikk pontosan a teljes kör $\\frac{120^\\circ}{360^\\circ} = \\frac{1}{3}$ része.

**1. A locsolt terület:**
$T = \\frac{1}{3} \\cdot r^2 \\pi \\approx \\frac{1}{3} \\cdot 6^2 \\cdot 3{,}14 = 12 \\cdot 3{,}14 = \\mathbf{37{,}68\\text{ m}^2}$.

**2. A körív hossza:**
$i = \\frac{1}{3} \\cdot 2 r \\pi \\approx \\frac{1}{3} \\cdot 12 \\cdot 3{,}14 = 4 \\cdot 3{,}14 = 12{,}56\\text{ m}$.

**3. Teljes gyepszegély (körív + két sugár):**
$K = 12{,}56 + 6 + 6 = \\mathbf{24{,}56\\text{ m}}$.

*A leggyakoribb csapda a 12,56 m: az csak a körív hossza, a két 6 m-es egyenes oldal nélkül.*`
    }
  }
};
