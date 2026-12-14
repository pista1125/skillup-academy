export default {
  id: 'A-K-17',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Kivágás a félbehajtott lapból',
      difficulty: 6,
      scenario: 'Zsófi egy téglalap alakú papírlapot középen, a piros szaggatott vonal mentén félbehajtott. A hajtásél mellől kivágta a szürkével jelölt kis négyzetet (1 × 1 egység), majd kinyitotta a lapot.',
      question: 'Milyen alakú **lyuk** lesz a kinyitott papírlapon?',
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
              [7, 1],
              [7, 4],
              [4, 4]
            ],
            fill: '#fef9c3',
            stroke: '#854d0e'
          },
          {
            kind: 'polygon',
            points: [
              [4, 2],
              [5, 2],
              [5, 3],
              [4, 3]
            ],
            fill: '#94a3b8',
            stroke: '#334155',
            dashed: true
          },
          {
            kind: 'line',
            from: [4, 0],
            to: [4, 5],
            color: '#ef4444',
            dashed: true
          },
          {
            kind: 'text',
            at: [2.2, 2.5],
            text: 'hajtásél →',
            size: 12,
            color: '#ef4444'
          }
        ]
      },
      options: [
        'Egy 1 × 1-es kis négyzet.',
        'Egy 2 × 1-es téglalap.',
        'Két különálló kis négyzet.',
        'Egy 2 × 2-es négyzet.'
      ],
      answer: 'Egy 2 × 1-es téglalap.',
      keywords: ['papírhajtás', 'tükrözés', 'szimmetria'],
      solution: `Amikor Zsófi kinyitja a lapot, a kivágott rész tükörképe megjelenik a piros hajtásél túloldalán is.

Mivel a szürke kis négyzet közvetlenül a **hajtásélhez ér**, a két 1 × 1-es kivágás összeér középen.

Így egy **2 egység széles és 1 egység magas téglalap** alakú lyuk keletkezik.

*Ha nem a hajtásélnél vágott volna, hanem beljebb, akkor két különálló lyuk lett volna.*`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Tükrözés és eltolás',
      difficulty: 6,
      scenario: 'A $P(2;3)$ pontot először az **$x$-tengelyre** tükrözzük, majd **$(+3; -1)$** vektorral **eltoljuk**.',
      question: 'Mik a végső koordináták?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 8,
        yMin: -6,
        yMax: 5,
        points: [
          {
            label: 'P',
            x: 2,
            y: 3
          }
        ]
      },
      answer: '(5; −4)',
      keywords: ['tükrözés', 'eltolás', 'transzformáció'],
      solution: `1. Tükrözés $x$-tengelyre: $(2;3) \\to (2;-3)$.
2. Eltolás $(+3;-1)$: $(2;-3) \\to (\\mathbf{5;-4})$.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '3.2',
      title: 'Három transzformáció egymás után',
      difficulty: 6,
      scenario: `A $P(3; -2)$ ponton egymás után három síkbeli transzformációt hajtunk végre:

1. Elforgatjuk az origó körül **90°-kal pozitív irányba** (az óramutató járásával ellentétesen).
2. A kapott pontot tükrözzük az **$y$-tengelyre**.
3. Végül eltoljuk a **$(+4; -5)$** vektorral.`,
      question: 'Mik a végső $P\'\'\'$ képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 6,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'P',
            x: 3,
            y: -2,
            color: '#ef4444'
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
            y2: -2,
            color: '#64748b',
            dashed: true
          }
        ]
      },
      options: ['(2; −2)', '(6; −2)', '(6; −8)', '(2; 8)'],
      answer: '(2; −2)',
      keywords: ['elforgatás', 'tengelyes tükrözés', 'eltolás', 'koordináta-rendszer'],
      solution: `Kövesd lépésről lépésre a $P(3; -2)$ pontot:

1. **+90°-os forgatás az origó körül:** $(x; y) \\to (-y; x)$, tehát
$P(3; -2) \\to P'(2; 3)$.
2. **Tükrözés az $y$-tengelyre:** az $x$-koordináta előjele változik,
$P'(2; 3) \\to P''(-2; 3)$.
3. **Eltolás $(+4; -5)$ vektorral:**
$P''' = (-2 + 4;\\ 3 - 5) = \\mathbf{(2; -2)}$.

*A (6; −8) negatív irányú forgatással vagy $x$-tengelyes tükrözéssel adódik; a (6; −2) kihagyja a tükrözést.*`
    }
  }
};
