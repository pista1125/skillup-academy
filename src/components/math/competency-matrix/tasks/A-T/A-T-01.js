export default {
  id: 'A-T-01',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Tükörkép a függőleges tükörben',
      difficulty: 2,
      scenario: 'Zsófi egy kartonlapra nagy **P** betűt rajzolt (A ábra), majd egy függőlegesen álló tükör elé tartotta.',
      question: 'Melyik ábra mutatja a **P** betű tükörképét a függőleges tükörben?',
      visual: {
        type: 'mirrorChoice',
        letter: 'P',
        axis: 'vertical'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['tengelyes tükrözés', 'tükörkép', 'szimmetria'],
      solution: `A függőleges tükörben a bal és a jobb oldal felcserélődik, a betű teteje viszont felül marad.

A **P** betű pocakja az eredetin jobbra néz, ezért a tükörképben **balra** néz és felül marad: ez a **C** ábra.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Tengelyes tükörkép',
      difficulty: 2,
      scenario: 'Az alábbi ábrán egy betű és négy lehetséges tükörképe látható.',
      question: 'Melyik a **"F"** betű **függőleges tengelyre** vonatkozó tükörképe?',
      visual: {
        type: 'mirrorChoice',
        letter: 'F',
        axis: 'vertical',
        options: ['F', 'Ⅎ', 'ꟻ', 'Ⅎ_rot']
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['tengelyes tükrözés'],
      solution: `**Függőleges (álló) tengelyes tükrözésnél:**

- Jobb ↔ bal felcserélődik
- A **"F"** tükörképe egy olyan alakzat, amelynek a vízszintes vonalai **balra** mutatnak.
- Ez a **C** ábra (ꟻ).`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Középpontos tükrözés az origóra',
      difficulty: 2,
      scenario: 'A koordináta-rendszerben felvettük a $P(3; -2)$ pontot. Ezt a pontot tükrözzük az **origóra** ($O(0; 0)$).',
      question: 'Mik a $P\'$ tükörkép koordinátái?',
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
            y: -2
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
            dashed: true
          }
        ]
      },
      options: ['(−3; 2)', '(−3; −2)', '(3; 2)', '(−2; 3)'],
      answer: '(−3; 2)',
      keywords: ['középpontos tükrözés', 'origó', 'koordináta-rendszer'],
      solution: `Az origóra való középpontos tükrözésnél **mindkét koordináta ellentettjére változik**:
$(x; y) \\to (-x; -y)$.

A $P(3; -2)$ pont képe:
$P' = (-3; -(-2)) = \\mathbf{(-3; 2)}$.

*A $(3; 2)$ az $x$ tengelyre, a $(-3; -2)$ pedig az $y$ tengelyre vonatkozó tükörkép.*`
    }
  }
};
