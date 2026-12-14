export default {
  id: 'A-T-36',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '1.1',
      title: 'Sokszög megnevezése',
      difficulty: 1,
      scenario: 'Nézd meg alaposan az ábrán látható sokszöget, és számold meg az oldalait!',
      question: 'Hogyan nevezzük ezt a sokszöget?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [3, 4.4],
              [5.1, 2.9],
              [4.3, 0.7],
              [1.7, 0.7],
              [0.9, 2.9]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          }
        ]
      },
      options: ['négyszög', 'ötszög', 'hatszög', 'hétszög'],
      answer: 'ötszög',
      keywords: ['sokszög', 'ötszög', 'oldalak száma'],
      solution: 'A sokszögnek **5 oldala** (és 5 csúcsa) van, ezért a neve **ötszög**.'
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Sokszög megnevezése',
      difficulty: 1,
      scenario: 'Egy sokszögnek **6 oldala** és **6 csúcsa** van.',
      question: 'Hogyan hívják?',
      visual: {
        type: 'formula',
        text: '6 oldal'
      },
      options: ['Négyszög', 'Ötszög', 'Hatszög', 'Hétszög'],
      answer: 'Hatszög',
      keywords: ['sokszög'],
      solution: '6 oldalú sokszög neve: **hatszög** (hexagon).'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Hatszög belső szögeinek összege',
      difficulty: 3,
      scenario: 'Egy pavilon alaprajza konvex **hatszög** alakú.',
      question: 'Mennyi egy hatszög belső szögeinek összege?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5.2,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2.8, 0.8],
              [5.2, 0.8],
              [6.4, 2.6],
              [5.2, 4.4],
              [2.8, 4.4],
              [1.6, 2.6]
            ],
            fill: '#e0e7ff',
            stroke: '#3730a3'
          }
        ]
      },
      options: ['360°', '540°', '720°', '1080°'],
      answer: '720°',
      keywords: ['sokszög', 'belső szögek összege', 'hatszög'],
      solution: `Egy $n$ oldalú konvex sokszög belső szögeinek összege $(n - 2) \\cdot 180^\\circ$.

Hatszögnél $n = 6$:

$(6 - 2) \\cdot 180^\\circ = 4 \\cdot 180^\\circ = \\mathbf{720^\\circ}$.

*Az 540° az ötszög belső szögeinek összege, a 360° pedig a négyszögé (és bármely konvex sokszög külső szögeinek összege).*`
    }
  }
};
