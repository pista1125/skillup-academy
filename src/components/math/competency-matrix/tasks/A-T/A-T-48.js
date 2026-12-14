export default {
  id: 'A-T-48',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Melyikből lesz kocka?',
      difficulty: 3,
      scenario: 'Négy papírkivágást látsz az ábrán. A vonalak mentén szeretnénk őket zárt kockává összehajtogatni.',
      question: 'Melyik kivágásból lehet **kockát** hajtogatni?',
      visual: {
        type: 'cubeNets'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      keywords: ['kockaháló', 'kocka', 'hajtogatás'],
      solution: `Az **A** kereszt alakú háló 6 négyzetből áll, és összehajtva minden lap a helyére kerül.

- A B-nél két lap egymásra hajlik,
- a C egy téglalap,
- a D 6 egymás melletti négyzetből nem záródik be oldalt.

Csak az **A** kivágásból lesz kocka.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Négyszög belső szögei',
      difficulty: 2,
      scenario: 'Egy tetszőleges négyszög belső szögeinek összege állandó.',
      question: 'Mekkora ez az összeg?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 4,
        label: 'négyszög',
        fill: '#ffe8b0',
        unit: 'cm'
      },
      options: ['180°', '270°', '360°', '720°'],
      answer: '360°',
      keywords: ['szög', 'négyszög'],
      solution: 'Egy négyszög belső szögeinek összege $\\mathbf{360°}$ (két háromszögre bontás).'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Paralelogramma szomszédos szögei',
      difficulty: 2,
      scenario: 'Egy paralelogramma egyik belső szöge **68°**.',
      question: 'Mekkora a mellette lévő (szomszédos) belső szöge?',
      visual: {
        type: 'figure',
        width: 9,
        height: 4.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.2, 0.8],
              [6.2, 0.8],
              [7.6, 3.6],
              [2.6, 3.6]
            ],
            fill: '#e0f2fe',
            stroke: '#0369a1'
          },
          {
            kind: 'text',
            at: [2.1, 1.25],
            text: '68°',
            size: 13
          },
          {
            kind: 'text',
            at: [5.7, 1.25],
            text: '?',
            size: 14,
            color: '#dc2626'
          }
        ]
      },
      options: ['22°', '68°', '112°', '136°'],
      answer: '112°',
      keywords: ['paralelogramma', 'szomszédos szögek', 'négyszög'],
      solution: `A paralelogrammában bármely két szomszédos belső szög összege **$180^\\circ$** (mivel egyoldali belső szögek párhuzamos egyenesek között).

Ezért a keresett szög:

$180^\\circ - 68^\\circ = \\mathbf{112^\\circ}$.

*A 68° a szemközti szög, a 22° pedig a $90^\\circ - 68^\\circ$ pótszög lenne.*`
    }
  }
};
