export default {
  id: 'A-K-18',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '3.2',
      title: 'Drótból hatszög és négyzet',
      difficulty: 4,
      scenario: 'Peti egy **48 cm** hosszú drótból olyan **szabályos hatszöget** hajlított, amelynek minden oldala egyenlő hosszú. Ezután kiegyenesítette a 48 cm-es drótot, és egy **négyzetet** hajlított belőle.',
      question: 'Hány centiméterrel hosszabb a négyzet egy oldala, mint a hatszög egy oldala?',
      visual: {
        type: 'figure',
        width: 9,
        height: 4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.3, 2],
              [2.1, 3.4],
              [3.7, 3.4],
              [4.5, 2],
              [3.7, 0.6],
              [2.1, 0.6]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af',
            label: '6 oldal'
          },
          {
            kind: 'polygon',
            points: [
              [5.6, 0.8],
              [8, 0.8],
              [8, 3.2],
              [5.6, 3.2]
            ],
            fill: '#dcfce7',
            stroke: '#166534',
            label: '4 oldal'
          }
        ]
      },
      options: ['2 cm-rel', '4 cm-rel', '6 cm-rel', '8 cm-rel'],
      answer: '4 cm-rel',
      keywords: ['szabályos sokszög', 'kerület', 'osztás'],
      solution: `Mindkét alakzat kerülete ugyanannyi: **48 cm**.

- A szabályos hatszög egy oldala: 48 : 6 = **8 cm**.
- A négyzet egy oldala: 48 : 4 = **12 cm**.

A különbség: 12 − 8 = **4 cm**.

*Minél kevesebb egyenlő oldalra osztjuk ugyanazt a kerületet, annál hosszabb lesz egy-egy oldal.*`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '3.3',
      title: 'Ismeretlen szabályos sokszög',
      difficulty: 6,
      scenario: 'Egy szabályos sokszög **egy belső szöge 140°**.',
      question: 'Hány oldala van?',
      visual: {
        type: 'formula',
        text: 'szabályos $n$-szög, egy szöge $= 140°$'
      },
      options: ['6', '8', '9', '10'],
      answer: '9',
      keywords: ['sokszög', 'szög'],
      solution: `$\\dfrac{(n-2)\\cdot 180°}{n} = 140°$

$(n-2)\\cdot 180 = 140n$

$180n - 360 = 140n$

$40n = 360 \\Rightarrow n = \\mathbf{9}$.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '3.2',
      title: 'Dísztér átlós kőösvényei',
      difficulty: 6,
      scenario: 'Egy szabályos sokszög alakú park minden **belső szöge 150°**. A tervezők minden csúcsot egyenes kőösvénnyel kötnek össze az összes nem szomszédos csúccsal, vagyis megépítik a sokszög **összes átlóját**.',
      question: 'Hány átlója van ennek a szabályos sokszögnek?',
      visual: {
        type: 'formula',
        formula: 'Külső szög = 180° − 150°',
        variables: [
          {
            name: 'n',
            desc: 'a szabályos sokszög oldalainak száma'
          },
          {
            name: 'átlók száma',
            desc: 'n · (n − 3) / 2'
          }
        ]
      },
      options: ['12', '54', '66', '108'],
      answer: '54',
      keywords: ['szabályos sokszög', 'belső szög', 'átlók száma'],
      solution: `**Oldalszám meghatározása külső szöggel:**
Egy külső szög $180^\\circ - 150^\\circ = 30^\\circ$.
Mivel a külső szögek összege mindig $360^\\circ$, a sokszög oldalszáma:
$n = \\dfrac{360^\\circ}{30^\\circ} = 12$ (szabályos tizenkétszög).

**Átlók száma:**
$\\dfrac{n(n - 3)}{2} = \\dfrac{12 \\cdot 9}{2} = \\mathbf{54}$.

*A 12 csak az oldalszám; a 66 az oldalakat is beleszámolja ($12 \\cdot 11 / 2$); a 108 pedig minden átlót kétszer számol.*`
    }
  }
};
