export default {
  id: 'A-T-32',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Betű függőleges tükörképe',
      difficulty: 2,
      scenario: 'Az **A** képen az eredeti **R** betű látható. Egy függőleges tükörben megfordul a jobb és a bal oldala.',
      question: 'Melyik kép mutatja az **R** betű függőleges tükörképét?',
      visual: {
        type: 'mirrorChoice',
        letter: 'R',
        axis: 'vertical'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['tükörkép', 'tengelyes tükrözés'],
      solution: `Függőleges tükörben az **R** betű függőleges szára a jobb oldalra kerül, a feje viszont felül marad.

Ez a **C** ábra.

*A B fejjel lefelé tükrözött, a D pedig elforgatott.*`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Betű tükörképe — M',
      difficulty: 2,
      scenario: 'Az **M** betűt függőleges tengelyre tükrözzük (mint egy tóparton a vízen).',
      question: 'Melyik betű lesz a tükörkép?',
      visual: {
        type: 'mirrorChoice',
        letter: 'M',
        axis: 'horizontal'
      },
      options: ['M', 'W', 'E', 'N'],
      answer: 'W',
      keywords: ['tükrözés', 'szimmetria', 'betű'],
      solution: `A **vízszintes tengelyre** (vízparti felszínre) tükrözés után a betű **fejjel lefelé** áll.

Az **M** fejjel lefelé egy **W**-nek látszik.

A helyes válasz: **W**.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Középpontos tükrözés az origóra',
      difficulty: 3,
      scenario: 'A $K(-2; 4)$ pontot **középpontosan tükrözzük** az $O(0; 0)$ origóra.',
      question: 'Mik a $K\'$ képpont koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 4,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'K',
            x: -2,
            y: 4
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
            x1: -2,
            y1: 4,
            x2: 0,
            y2: 0,
            dashed: true
          }
        ]
      },
      options: ['(2; −4)', '(2; 4)', '(−2; −4)', '(4; −2)'],
      answer: '(2; −4)',
      keywords: ['középpontos tükrözés', 'origó', 'koordináta-rendszer'],
      solution: `Az origóra történő középpontos tükrözéskor **mindkét koordináta** az ellentettjére változik:

$(x;\\ y) \\to (-x;\\ -y)$.

Tehát $K(-2;\\ 4) \\to K'\\mathbf{(2;\\ -4)}$.

*A (2; 4) és a (−2; −4) csak az egyik tengelyre való tükrözés eredménye.*`
    }
  }
};
