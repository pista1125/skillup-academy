export default {
  id: 'A-T-14',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Derékszög a faliórán',
      difficulty: 2,
      scenario: 'Az ábrán négy falióra mutat különböző egész órákat.',
      question: 'Melyik órán zár be a két mutató pontosan **derékszöget**?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'A',
            h: 2,
            m: 0
          },
          {
            label: 'B',
            h: 3,
            m: 0
          },
          {
            label: 'C',
            h: 5,
            m: 0
          },
          {
            label: 'D',
            h: 6,
            m: 0
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['derékszög', 'óra', 'szög'],
      solution: `A derékszög olyan, mint egy papírlap sarka (a körlap negyede).

**3 órakor** a nagymutató felfelé (12-re), a kismutató jobbra (3-ra) mutat, így pontosan derékszöget zárnak be. Ez a **B** óra.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '1.2',
      title: 'Óramutatók szöge',
      difficulty: 2,
      scenario: 'Egy analóg óra **3 órát** mutat.',
      question: 'Mekkora szöget zár be a kis- és a nagymutató?',
      visual: {
        type: 'clockPair',
        hour: 3,
        minute: 0
      },
      options: ['30°', '60°', '90°', '180°'],
      answer: '90°',
      keywords: ['szög', 'óra', 'derékszög'],
      solution: `A teljes kör **360°**, és az óralap **12 egyenlő részre** van osztva.

Egy óraosztás: $360° / 12 = 30°$.

3 óránál a mutatók **3 osztásnyira** vannak egymástól: $3 \\cdot 30° = \\mathbf{90°}$. Ez egy **derékszög**.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '1.4',
      title: 'Konvex ötszög szögeinek összege',
      difficulty: 3,
      scenario: 'Az ábrán egy konvex ötszög látható. Egy $n$ oldalú konvex sokszög belső szögeinek összege $(n - 2) \\cdot 180^\\circ$.',
      question: 'Mennyi egy konvex ötszög belső szögeinek összege?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5.4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [3, 4.9],
              [5.1, 3.3],
              [4.3, 0.8],
              [1.7, 0.8],
              [0.9, 3.3]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          }
        ]
      },
      options: ['360°', '450°', '540°', '720°'],
      answer: '540°',
      keywords: ['sokszög', 'ötszög', 'belső szögek összege'],
      solution: `Az ötszög egyik csúcsából 2 átló húzható, ezek **3 háromszögre** bontják a sokszöget.

A belső szögek összege:
$(5 - 2) \\cdot 180^\\circ = 3 \\cdot 180^\\circ = \\mathbf{540^\\circ}$.

*A 360° a négyszög, a 720° pedig a hatszög belső szögeinek összege.*`
    }
  }
};
