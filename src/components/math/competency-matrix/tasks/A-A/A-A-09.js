export default {
  id: 'A-A-09',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '2.2',
      title: 'Szimmetrikus betű',
      difficulty: 2,
      scenario: 'Ha egy betűt függőlegesen félbehajtunk, és a két fele pontosan fedi egymást, akkor van **függőleges szimmetriatengelye**.',
      question: 'Melyik betűnek van függőleges szimmetriatengelye?',
      visual: {
        type: 'figure',
        width: 8,
        height: 2.4,
        shapes: [
          {
            kind: 'text',
            at: [1, 1],
            text: 'F',
            size: 44
          },
          {
            kind: 'text',
            at: [3, 1],
            text: 'M',
            size: 44
          },
          {
            kind: 'text',
            at: [5, 1],
            text: 'R',
            size: 44
          },
          {
            kind: 'text',
            at: [7, 1],
            text: 'G',
            size: 44
          }
        ]
      },
      options: ['F', 'M', 'R', 'G'],
      answer: 'M',
      keywords: ['szimmetria', 'tengely', 'betűk'],
      solution: `Az **M** betű bal és jobb fele egymás tükörképe: középen függőlegesen félbehajtva fedik egymást.

Az F, az R és a G jobb oldala más, mint a bal, ezért nincs függőleges tengelyük.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '2.4',
      title: 'Tetris-mintázat tükrözése',
      difficulty: 4,
      scenario: 'Egy Tetris-játékban egy **L-alakú darab** fele látható. Az alakzat **vízszintes tengelyre** tükrözött másik felét kell megtalálnod.',
      question: 'Melyik pont lesz a $(2; 3)$ pont **vízszintes tengelyre** való tükörképe?',
      visual: {
        type: 'symmetryHalf',
        axis: 'horizontal',
        halfPoints: [
          {
            x: 2,
            y: 3
          },
          {
            x: 3,
            y: 3
          },
          {
            x: 2,
            y: 2
          }
        ]
      },
      options: ['(−2; 3)', '(2; −3)', '(−2; −3)', '(3; 2)'],
      answer: '(2; −3)',
      keywords: ['tükrözés', 'koordináta', 'Tetris'],
      solution: `**Vízszintes tengelyre tükrözéskor:**

- $x$ változatlan, $y$ előjele megváltozik.
- $(2; 3) \\to (\\mathbf{2;\\ -3})$.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'Két tükrözés egymás után',
      difficulty: 4,
      scenario: 'Az $A(2; 5)$ pontot először az $x$ tengelyre, majd a kapott pontot az $y$ tengelyre tükrözzük.',
      question: 'Hol lesz a végső képpont?',
      visual: {
        type: 'coordinateGrid',
        xMin: -6,
        xMax: 6,
        yMin: -6,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: 2,
            y: 5
          }
        ]
      },
      options: ['(2; −5)', '(−2; 5)', '(−2; −5)', '(5; 2)'],
      answer: '(−2; −5)',
      keywords: ['tengelyes tükrözés', 'koordináta-rendszer'],
      solution: `1. $x$ tengelyre: az $y$ előjele változik → $(2; -5)$.
2. $y$ tengelyre: az $x$ előjele változik → $\\mathbf{(-2; -5)}$.

Érdekesség: a két tükrözés együtt egy **origóra vonatkozó középpontos tükrözés**.`
    }
  }
};
