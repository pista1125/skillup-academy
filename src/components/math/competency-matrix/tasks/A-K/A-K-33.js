export default {
  id: 'A-K-33',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '3.1',
      title: 'Szemközti lapok a kockahálón',
      difficulty: 6,
      scenario: 'Egy dobókocka hálóját rajzoltuk le a négyzethálóra, a lapokra számokat írtunk **1-től 6-ig**. Ha összehajtjuk a hálót kockává, minden lapnak lesz egy szemközti párja.',
      question: 'Melyik szám kerül a **2-es** lappal **szembe**?',
      visual: {
        type: 'figure',
        width: 5,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 3],
              [3, 3],
              [3, 4],
              [2, 4]
            ],
            fill: '#fef3c7',
            label: '1'
          },
          {
            kind: 'polygon',
            points: [
              [1, 2],
              [2, 2],
              [2, 3],
              [1, 3]
            ],
            fill: '#fde68a',
            label: '2'
          },
          {
            kind: 'polygon',
            points: [
              [2, 2],
              [3, 2],
              [3, 3],
              [2, 3]
            ],
            fill: '#fef3c7',
            label: '3'
          },
          {
            kind: 'polygon',
            points: [
              [3, 2],
              [4, 2],
              [4, 3],
              [3, 3]
            ],
            fill: '#fef3c7',
            label: '4'
          },
          {
            kind: 'polygon',
            points: [
              [2, 1],
              [3, 1],
              [3, 2],
              [2, 2]
            ],
            fill: '#fef3c7',
            label: '5'
          },
          {
            kind: 'polygon',
            points: [
              [2, 0],
              [3, 0],
              [3, 1],
              [2, 1]
            ],
            fill: '#fef3c7',
            label: '6'
          }
        ]
      },
      options: ['1', '4', '5', '6'],
      answer: '4',
      keywords: ['kockaháló', 'szemközti lap', 'térlátás'],
      solution: `Képzeljük el, hogy a **3-as** lap marad alul az asztalon, a többi lapot pedig felhajtjuk!

- A **2-es** lap lesz a bal oldalfal.
- A **4-es** lap lesz a jobb oldalfal.
- Az **1-es** a hátsó fal, az **5-ös** az elülső fal, a **6-os** pedig a teteje (a 3-assal szemben).

A bal és a jobb oldalfal egymással szemben van, tehát a **2-essel szembe a 4-es** kerül.`
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '3.3',
      title: 'Nem kocka-háló',
      difficulty: 6,
      scenario: 'A négy ábrán **hat négyzetből** álló síkidomokat látunk.',
      question: 'Melyik **nem** hajtható össze kockává?',
      visual: {
        type: 'cubeNets'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'D',
      keywords: ['háló', 'kocka'],
      solution: 'A **D** ábrán az elrendezés olyan, hogy összehajtáskor két négyzet egymásra kerülne → nem kocka-háló.'
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '3.5',
      title: 'Háromszög alapú díszdoboz hálója',
      difficulty: 5,
      scenario: 'Egy egyenlő szárú háromszög alapú egyenes hasáb (sátor alakú díszdoboz) alapéle **12 cm**, a háromszög szárai **10 cm**-esek, a hasáb hossza **20 cm**. Négy tanuló tett egy-egy állítást a doboz kiterített hálójáról.',
      question: 'Melyik állítás **hamis**?',
      visual: {
        type: 'triPrism',
        baseLabel: '12 cm',
        sideLabel: '10 cm',
        lengthLabel: '20 cm',
        label: 'Egyenlő szárú háromszög alapú hasáb'
      },
      options: [
        'A háló összesen 5 sokszögből áll: két háromszögből és három téglalapból.',
        'A három téglalap közül kettő egybevágó, a harmadik szélesebb náluk.',
        'A háló teljes területe 736 cm².',
        'A hálóban lévő két háromszög összterülete 120 cm².'
      ],
      answer: 'A hálóban lévő két háromszög összterülete 120 cm².',
      keywords: ['háromszög-hasáb', 'felszín', 'Pitagorasz-tétel', 'állítások értékelése'],
      solution: `Számoljuk ki a háromszög alaplap magasságát Pitagorasz-tétellel (a fél alap $12 : 2 = 6\\text{ cm}$):

$m = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ cm}$.

- Egy háromszög területe: $T_\\triangle = \\frac{12 \\cdot 8}{2} = 48\\text{ cm}^2$, így a **két háromszög összterülete** $2 \\cdot 48 = 96\\text{ cm}^2$ (nem $120\\text{ cm}^2$ — ezért ez az állítás **hamis**).
- A palást három téglalapja: két $10 \\times 20 = 200\\text{ cm}^2$-es és egy $12 \\times 20 = 240\\text{ cm}^2$-es lap, összesen $640\\text{ cm}^2$.
- Teljes felszín: $96 + 640 = 736\\text{ cm}^2$ (igaz).

*A 120 cm² tipikus csapda: akkor jön ki, ha a 10 cm-es szárat használjuk magasságként.*`
    }
  }
};
