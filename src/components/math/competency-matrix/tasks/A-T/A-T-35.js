export default {
  id: 'A-T-35',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Derékszögek az ötszögben',
      difficulty: 2,
      scenario: 'A négyzethálón egy ötszög látható. A rács vonalai mindenhol derékszöget zárnak be egymással.',
      question: 'Hány **derékszöge** van ennek az ötszögnek?',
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
              [6, 4],
              [3, 4],
              [1, 2]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          }
        ]
      },
      options: ['1 db', '2 db', '3 db', '4 db'],
      answer: '3 db',
      keywords: ['derékszög', 'ötszög', 'sokszög'],
      solution: `Nézzük meg az ötszög 5 csúcsát:

- bal alsó, jobb alsó és jobb felső sarok: ezek pontosan követik a négyzetrácsot, tehát **3 db derékszög**;
- a bal felső két saroknál ferde oldal van, ott tompaszögek találhatók.

Az ötszögnek összesen **3 db** derékszöge van.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '1.3',
      title: 'Síknegyed meghatározása',
      difficulty: 2,
      scenario: 'Egy $P$ pont koordinátái $(3; -4)$.',
      question: 'Melyik **síknegyedben** van?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'P',
            x: 3,
            y: -4
          }
        ]
      },
      options: ['I.', 'II.', 'III.', 'IV.'],
      answer: 'IV.',
      keywords: ['koordináta', 'síknegyed'],
      solution: '$x > 0$ és $y < 0$ → **IV. síknegyed**.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '1.1',
      title: 'Melyik síknegyedben van a pont?',
      difficulty: 1,
      scenario: 'A derékszögű koordináta-rendszerben az $M$ pont koordinátái: $M(5; -3)$.',
      question: 'Melyik síknegyedben helyezkedik el az $M$ pont?',
      visual: {
        type: 'coordinateGrid',
        xMin: -4,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        points: []
      },
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      answer: 'IV. síknegyed',
      keywords: ['síknegyed', 'koordináta-rendszer'],
      solution: `A síknegyedek előjelei (az óramutató járásával ellentétesen haladva):

- **I.:** $(+; +)$
- **II.:** $(-; +)$
- **III.:** $(-; -)$
- **IV.:** $(+; -)$

Mivel $x = 5 > 0$ és $y = -3 < 0$, az $M(5;\\ -3)$ pont a **IV. síknegyedben** található.`
    }
  }
};
