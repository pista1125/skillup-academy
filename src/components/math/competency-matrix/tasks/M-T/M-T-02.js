export default {
  id: 'M-T-02',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.1',
      thinkingSub: '1.2',
      title: 'Számegyenes 0-tól 100-ig',
      difficulty: 2,
      scenario: 'A számegyenesen 0 és 100 között **10 egyenlő részre** osztottuk a szakaszt.',
      question: 'Melyik betű jelöli a **70**-et?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 100,
        divisions: 10,
        labelEvery: 5,
        points: [
          {
            x: 30,
            label: 'A'
          },
          {
            x: 60,
            label: 'B'
          },
          {
            x: 70,
            label: 'C'
          },
          {
            x: 80,
            label: 'D'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['számegyenes', 'beosztás', 'tízesek'],
      solution: `100-at 10 egyenlő részre osztva egy beosztás 100 : 10 = **10** egységet ér.

Az 50 után két beosztással (50 + 20 = 70) áll a **C** pont.`
    },
    6: {
      contentSub: '1.1.1',
      thinkingSub: '1.2',
      title: 'Számegyenes — tört elhelyezése',
      difficulty: 2,
      scenario: 'A számegyenesen 0 és 1 között 8 egyenlő részre osztottuk a szakaszt.',
      question: 'Melyik pont jelöli az $\\tfrac{5}{8}$-ot?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 1,
        divisions: 8,
        points: [
          {
            x: 0.375,
            label: 'A'
          },
          {
            x: 0.5,
            label: 'B'
          },
          {
            x: 0.625,
            label: 'C'
          },
          {
            x: 0.75,
            label: 'D'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['számegyenes', 'tört'],
      solution: `**Számegyenes olvasása:**

1. A 0-tól 1-ig tartó szakaszt **8 egyenlő részre** osztottuk.
2. Az $\\tfrac{5}{8}$ tehát a **0-tól számított 5. osztáspont**.
3. A C pont van ott → **C a helyes válasz**.`
    },
    8: {
      contentSub: '1.1.1',
      thinkingSub: '1.2',
      title: 'Negatív tizedes tört a számegyenesen',
      difficulty: 2,
      scenario: 'A számegyenesen a −3 és a −1 közötti szakaszt 8 egyenlő részre osztottuk.',
      question: 'Melyik számot jelöli az $A$ pont?',
      visual: {
        type: 'numberLine',
        min: -3,
        max: -1,
        divisions: 8,
        labelEvery: 4,
        points: [
          {
            x: -2.25,
            label: 'A'
          }
        ]
      },
      options: ['−2,25', '−1,75', '−2,75', '−2,2'],
      answer: '−2,25',
      keywords: ['számegyenes', 'negatív számok', 'tizedes tört'],
      solution: `A $-3$ és $-1$ közötti távolság $2$ egység, amelyet $8$ egyenlő részre osztottunk, így egy osztás értéke:
$\\frac{2}{8} = 0{,}25$.

Az $A$ pont a $-2$-től **1 osztással balra** (a kisebb számok felé) helyezkedik el:
$-2 - 0{,}25 = \\mathbf{-2{,}25}$.

*A −1,75 a −2-től jobbra lenne 1 osztással.*`
    }
  }
};
