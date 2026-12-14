export default {
  id: 'A-K-02',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Ferdeszélű kiskert',
      difficulty: 5,
      scenario: 'Bori négyzethálós lapra rajzolta le a kert új fűszerágyását. Egy kis négyzet a valóságban **1 m²**.',
      question: 'Mekkora a fűszerágyás **területe**?',
      visual: {
        type: 'figure',
        width: 7,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [6, 1],
              [6, 3],
              [5, 4],
              [2, 4],
              [1, 3]
            ],
            fill: '#bbf7d0',
            stroke: '#166534'
          }
        ]
      },
      options: ['13 m²', '14 m²', '15 m²', '16 m²'],
      answer: '14 m²',
      keywords: ['terület', 'négyzetháló', 'fél négyzet'],
      solution: `Számoljuk meg először a teljes kis négyzeteket, majd a fél négyzeteket!

- Alsó téglalap: 5 négyzet széles, 2 sor magas → 5 · 2 = **10 négyzet**.
- Felső sor: középen **3 teljes négyzet**, bal és jobb szélén pedig 1-1 **fél négyzet**.
- A két fél négyzet együtt pontosan **1 teljes négyzetet** ad.

Összesen: 10 + 3 + 1 = **14 m²**.

*Vigyázz: ne hagyd ki a két fél négyzetet, de ne is számold őket külön-külön 1-1 egésznek!*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Szabálytalan kert',
      difficulty: 7,
      scenario: 'Egy szabálytalan alakú kert rácsmezőkre osztott rajza látható. Minden rácsnégyzet oldala **1 m**.',
      question: 'Hány m² a kert területe? (Csak az egész négyzeteket és a pontos felezőket számold.)',
      visual: {
        type: 'grid',
        w: 8,
        h: 6,
        shadedCells: [
          [1, 1],
          [2, 1],
          [3, 1],
          [4, 1],
          [5, 1],
          [1, 2],
          [2, 2],
          [3, 2],
          [4, 2],
          [5, 2],
          [6, 2],
          [2, 3],
          [3, 3],
          [4, 3],
          [5, 3],
          [6, 3],
          [3, 4],
          [4, 4],
          [5, 4]
        ]
      },
      options: ['17 m²', '18 m²', '19 m²', '20 m²'],
      answer: '19 m²',
      keywords: ['terület', 'becslés', 'rácshálózat'],
      solution: `**Négyzetek számolása:**

- 1. sor: 5 négyzet
- 2. sor: 6 négyzet
- 3. sor: 5 négyzet
- 4. sor: 3 négyzet

$5 + 6 + 5 + 3 = \\mathbf{19}$ négyzet → **19 m²**.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Iskolaudvari pihenőkert füvesítése',
      difficulty: 6,
      scenario: 'Egy iskolaudvar pihenőkertje egy **12 m × 8 m**-es téglalapból és a jobb oldali 8 m-es oldalához csatlakozó **félkörből** áll. A téglalap közepén egy **4 m átmérőjű** kör alakú kavicsos pihenőhely található, amelyet nem füvesítenek; a többi részre fűmagot vetnek. **1 doboz** fűmag **30 m²**-re elegendő. ($\\pi \\approx 3{,}14$)',
      question: 'Legalább hány doboz fűmagot kell vásárolni?',
      visual: {
        type: 'figure',
        width: 11,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [7, 1],
              [7, 5],
              [1, 5]
            ],
            fill: '#bbf7d0',
            stroke: '#166534'
          },
          {
            kind: 'sector',
            c: [7, 3],
            r: 2,
            start: -90,
            end: 90,
            fill: '#bbf7d0',
            stroke: '#166534'
          },
          {
            kind: 'circle',
            c: [4, 3],
            r: 1,
            fill: '#e2e8f0',
            stroke: '#475569'
          },
          {
            kind: 'line',
            from: [3, 3],
            to: [5, 3],
            color: '#b91c1c',
            width: 1.8
          },
          {
            kind: 'text',
            at: [4, 3.45],
            text: 'd = 4 m',
            size: 12,
            color: '#b91c1c'
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [7, 1],
            text: '12 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [1, 5],
            text: '8 m',
            offset: 0.6
          }
        ]
      },
      options: ['3 doboz', '4 doboz', '5 doboz', '6 doboz'],
      answer: '4 doboz',
      keywords: ['összetett síkidom', 'kör területe', 'felfelé kerekítés'],
      solution: `**Téglalap területe:** $12 \\cdot 8 = 96\\text{ m}^2$.

**Félkör területe** ($d = 8\\text{ m} \\Rightarrow r = 4\\text{ m}$):
$\\dfrac{4^2 \\cdot 3{,}14}{2} = 8 \\cdot 3{,}14 = 25{,}12\\text{ m}^2$.

**Kavicsos kör területe** ($d = 4\\text{ m} \\Rightarrow r = 2\\text{ m}$):
$2^2 \\cdot 3{,}14 = 12{,}56\\text{ m}^2$.

**Füvesítendő terület:** $96 + 25{,}12 - 12{,}56 = 108{,}56\\text{ m}^2$.

**Dobozok száma:** $108{,}56 : 30 \\approx 3{,}62$ — a 3 doboz kevés, ezért **4 doboz** kell.

*Az 5 doboz akkor jön ki, ha elfelejtjük kivonni a kavicsos kört ($121{,}12 : 30 \\approx 4{,}04 \\to 5$), a 3 doboz pedig a hibás lefelé kerekítés eredménye.*`
    }
  }
};
