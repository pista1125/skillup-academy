export default {
  id: 'A-A-04',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Fél ház tükrözése',
      difficulty: 4,
      scenario: 'Dani egy ház felét rajzolta le a négyzethálóra. A piros szaggatott vonal a tükörtengely: a ház másik fele ennek a tükörképe lesz.',
      question: 'Hány kis négyzetből fog állni a **teljes** ház?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [4, 1],
              [1, 1],
              [1, 3],
              [2, 3],
              [2, 4],
              [4, 4]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'line',
            from: [4, 0],
            to: [4, 5],
            color: '#ef4444',
            dashed: true
          }
        ]
      },
      options: ['8', '12', '16', '18'],
      answer: '16',
      keywords: ['tengelyes tükrözés', 'szimmetria', 'terület'],
      solution: `A megrajzolt fél ház: alul 3 · 2 = 6 négyzet, felül 2 · 1 = 2 négyzet, összesen **8 négyzet**.

A tükörkép ugyanakkora, mint az eredeti, ezért a másik fél is 8 négyzet.

A teljes ház: 8 + 8 = **16 négyzet**.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Mintázat kiegészítése',
      difficulty: 4,
      scenario: 'Egy **négyzetrácson** látható egy alakzat fele. A **szaggatott vonal** a szimmetriatengely.',
      question: 'Hány rácspont szükséges az alakzat másik felének megrajzolásához, ha a félnek 5 csúcsa van?',
      visual: {
        type: 'symmetryHalf',
        axis: 'vertical',
        halfPoints: [
          {
            x: 2,
            y: 1
          },
          {
            x: 3,
            y: 2
          },
          {
            x: 4,
            y: 3
          },
          {
            x: 3,
            y: 4
          },
          {
            x: 2,
            y: 5
          }
        ]
      },
      options: ['3 pont', '4 pont', '5 pont', '10 pont'],
      answer: '5 pont',
      keywords: ['tengelyes tükrözés', 'szimmetria'],
      solution: `**Tengelyes tükrözés:**

Minden egyes csúcsnak van egy **tükörképe** a tengelyen túl, azonos $y$ koordinátával, a tengelytől ugyanolyan távolságra.

5 csúcs → **5 tükörpont**.

**A helyes válasz: 5 pont.**`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Forgatás az origó körül',
      difficulty: 5,
      scenario: 'A $P(3; 1)$ pontot az origó körül **90°-kal pozitív irányba** (az óramutató járásával ellentétesen) elforgatjuk.',
      question: 'Mik a $P\'$ képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        points: [
          {
            label: 'P',
            x: 3,
            y: 1
          },
          {
            label: 'O',
            x: 0,
            y: 0,
            color: '#0f172a'
          }
        ],
        lines: [
          {
            x1: 0,
            y1: 0,
            x2: 3,
            y2: 1,
            dashed: true
          }
        ]
      },
      options: ['(−1; 3)', '(1; −3)', '(−3; −1)', '(3; −1)'],
      answer: '(−1; 3)',
      keywords: ['elforgatás', 'koordináta-rendszer'],
      solution: `90°-os pozitív forgatásnál $(x; y) \\to (-y; x)$.

Ellenőrzés rajzzal: az $OP$ szakasz „3 jobbra, 1 fel”. Negyed fordulat balra után ebből „3 fel, 1 balra” lesz.

$P' = \\mathbf{(-1; 3)}$.

*Az (1; −3) a negatív irányú (óramutató járása szerinti) forgatás eredménye.*`
    }
  }
};
