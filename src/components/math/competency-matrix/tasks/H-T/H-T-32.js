export default {
  id: 'H-T-32',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Matekverseny pontszámai',
      difficulty: 1,
      scenario: 'Az oszlopdiagram négy negyedikes tanuló pontszámát mutatja az iskolai matekversenyen.',
      question: 'Ki szerezte a **legtöbb** pontot?',
      visual: {
        type: 'barChart',
        xLabel: 'Tanuló',
        yLabel: 'Pont',
        yMin: 0,
        yMax: 50,
        bars: [
          {
            label: 'Lili',
            value: 36,
            color: '#2563eb'
          },
          {
            label: 'Marci',
            value: 44,
            color: '#16a34a'
          },
          {
            label: 'Sára',
            value: 32,
            color: '#f59e0b'
          },
          {
            label: 'Áron',
            value: 40,
            color: '#ef4444'
          }
        ]
      },
      options: ['Lili', 'Marci', 'Sára', 'Áron'],
      answer: 'Marci',
      keywords: ['oszlopdiagram', 'leolvasás', 'legnagyobb'],
      solution: 'A legmagasabb oszlop **Marcié** (44 pont), ezért ő szerezte a legtöbb pontot.'
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Diagram — matek dolgozat',
      difficulty: 2,
      scenario: 'A diagram matek dolgozat adatait mutatja.',
      question: 'Hol a **legnagyobb** érték?',
      visual: {
        type: 'barChart',
        xLabel: '',
        yLabel: '',
        yMin: 0,
        yMax: 104,
        bars: [
          {
            label: 'Anna',
            value: 82,
            color: '#2563eb'
          },
          {
            label: 'Béla',
            value: 94,
            color: '#16a34a'
          },
          {
            label: 'Cili',
            value: 70,
            color: '#f59e0b'
          },
          {
            label: 'Dani',
            value: 88,
            color: '#ef4444'
          },
          {
            label: 'Éva',
            value: 78,
            color: '#8b5cf6'
          }
        ]
      },
      options: ['Anna', 'Béla', 'Cili', 'Dani', 'Éva'],
      answer: 'Béla',
      keywords: ['oszlopdiagram'],
      solution: 'A legmagasabb: **Béla** (94).'
    },
    8: {
      contentSub: '2.1.2',
      thinkingSub: '1.2',
      title: 'Pont illeszkedése egyenesre',
      difficulty: 2,
      scenario: 'A koordináta-rendszerben az $y = 2x - 1$ hozzárendelés grafikonját ábrázoltuk, rajta az $A(0; -1)$ és a $B(2; 3)$ ponttal.',
      question: 'Az alábbi pontok közül melyik illeszkedik erre az egyenesre?',
      visual: {
        type: 'coordinateGrid',
        xMin: -2,
        xMax: 4,
        yMin: -3,
        yMax: 6,
        points: [
          {
            label: 'A',
            x: 0,
            y: -1,
            color: '#2563eb'
          },
          {
            label: 'B',
            x: 2,
            y: 3,
            color: '#2563eb'
          }
        ],
        lines: [
          {
            x1: -1,
            y1: -3,
            x2: 3.5,
            y2: 6,
            color: '#2563eb'
          }
        ]
      },
      options: ['(1; 2)', '(3; 5)', '(3; 6)', '(−1; 1)'],
      answer: '(3; 5)',
      keywords: ['lineáris függvény', 'grafikon', 'koordináta-rendszer'],
      solution: `Helyettesítsük be a pontok $x$ koordinátáját az $y = 2x - 1$ szabályba:
- $x = 3$ esetén: $y = 2 \\cdot 3 - 1 = 5 \\implies \\mathbf{(3; 5)}$ illeszkedik az egyenesre.
- Ellenőrzésként: $(1; 2)$-nél $2 \\cdot 1 - 1 = 1 \\ne 2$, $(-1; 1)$-nél $2 \\cdot (-1) - 1 = -3 \\ne 1$.

*A (3; 6) akkor jönne ki, ha elfelejtenénk levonni az 1-et.*`
    }
  }
};
