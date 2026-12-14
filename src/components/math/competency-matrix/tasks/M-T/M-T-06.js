export default {
  id: 'M-T-06',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '1.6',
      title: 'Tavaszi hőmérő',
      difficulty: 2,
      scenario: 'Tavaszi reggelen Eszter megnézte a kertben lévő hőmérőt. A skála **0 °C-tól 20 °C-ig** tart, minden osztás 1 fokot jelent.',
      question: 'Hány Celsius-fokot mutat a **H** jelű pont?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 20,
        divisions: 20,
        labelEvery: 5,
        points: [
          {
            x: 14,
            label: 'H'
          }
        ]
      },
      options: ['12 °C', '13 °C', '14 °C', '16 °C'],
      answer: '14 °C',
      keywords: ['hőmérő', 'skála', 'leolvasás'],
      solution: `A 15-ös jelölés előtt pontosan egy osztással áll a **H** pont.

15 − 1 = **14 °C**.`
    },
    6: {
      contentSub: '1.1.1',
      thinkingSub: '1.6',
      title: 'Hőmérő leolvasása',
      difficulty: 2,
      scenario: 'Téli reggelen Kati megnézi a kinti hőmérőt a kertben.',
      question: 'Hány Celsius fokot mutat a hőmérő?',
      visual: {
        type: 'numberLine',
        min: -10,
        max: 10,
        divisions: 20,
        points: [
          {
            x: -4,
            label: 'H'
          }
        ]
      },
      options: ['$-6\\,°C$', '$-4\\,°C$', '$4\\,°C$', '$6\\,°C$'],
      answer: '$-4\\,°C$',
      keywords: ['számegyenes', 'negatív szám', 'hőmérséklet'],
      solution: `**Számegyenes leolvasása:**

1. A skála $-10$-től $+10$-ig tart, **20 egyenlő** részre van osztva (1 fokos osztások).
2. A 0-tól **balra** 4 osztásra van a jelölés → negatív irány.
3. A mutatott érték: $\\mathbf{-4\\,°C}$.`
    },
    8: {
      contentSub: '1.1.1',
      thinkingSub: '1.6',
      title: 'Téli hőmérséklet-ingadozás',
      difficulty: 2,
      scenario: 'Egy hegyi mérőállomáson leolvasták a hajnali ($H$) és a délutáni ($D$) hőmérsékletet °C-ban. Az értékeket a számegyenes mutatja.',
      question: 'Hány °C-kal emelkedett a hőmérséklet hajnaltól délutánig?',
      visual: {
        type: 'numberLine',
        min: -12,
        max: 8,
        divisions: 10,
        labelEvery: 2,
        points: [
          {
            x: -8,
            label: 'H'
          },
          {
            x: 4,
            label: 'D'
          }
        ]
      },
      options: ['12 °C', '4 °C', '−12 °C', '8 °C'],
      answer: '12 °C',
      keywords: ['számegyenes', 'negatív számok', 'különbség'],
      solution: `A számegyenesről leolvasható, hogy egy osztás $2\\text{ °C}$:
$H = -8\\text{ °C}$, $D = +4\\text{ °C}$.

A hőmérséklet-emelkedés:
$4 - (-8) = 4 + 8 = \\mathbf{12}\\text{ °C}$.

*A −8 °C-tól 0 °C-ig 8 fokot, majd 0 °C-tól +4 °C-ig még 4 fokot emelkedett.*`
    }
  }
};
