export default {
  id: 'H-T-08',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.3.1',
      thinkingSub: '1.4',
      title: 'Négyzet alakú karám',
      difficulty: 2,
      scenario: 'Egy négyzet kerületét úgy kapjuk meg, hogy az oldalhosszt megszorozzuk **4-gyel**.',
      question: 'Mekkora a kerülete annak a négyzetnek, amelynek az oldala **12 m**?',
      visual: {
        type: 'formula',
        formula: 'Kerület = 4 · oldal',
        variables: [
          {
            name: 'oldal',
            desc: 'a négyzet egyik oldalának hossza'
          }
        ],
        example: {
          oldal: '5 m',
          'Kerület': '20 m'
        }
      },
      options: ['16 m', '24 m', '48 m', '52 m'],
      answer: '48 m',
      keywords: ['képlet', 'négyzet', 'kerület'],
      solution: `Helyettesítsük be a 12 m-t a szabályba:

4 · 12 = **48 m**.`
    },
    6: {
      contentSub: '2.3.1',
      thinkingSub: '1.4',
      title: 'Négyzet kerülete',
      difficulty: 2,
      scenario: 'Egy négyzet kerületét a $K = 4 \\cdot a$ képlettel számoljuk, ahol $a$ az oldal hossza.',
      question: 'Mekkora a kerülete egy **7 cm** oldalú négyzetnek?',
      visual: {
        type: 'formula',
        formula: 'K = 4 · a',
        variables: [
          {
            name: 'a',
            desc: 'az oldal hossza (cm)'
          }
        ],
        example: {
          a: 7
        }
      },
      options: ['14 cm', '21 cm', '28 cm', '49 cm'],
      answer: '28 cm',
      keywords: ['képlet', 'behelyettesítés', 'kerület'],
      solution: `**Behelyettesítés:**

$K = 4 \\cdot a = 4 \\cdot 7 = \\mathbf{28}$ cm.`
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '1.4',
      title: 'Celsiusból Fahrenheitbe',
      difficulty: 2,
      scenario: 'A hőmérsékletet Celsius-fokról ($C$) Fahrenheit-fokra ($F$) az ábrán látható képlettel válthatjuk át.',
      question: 'Hány °F felel meg **25 °C**-nak?',
      visual: {
        type: 'formula',
        formula: 'F = 1,8 · C + 32',
        variables: [
          {
            name: 'C',
            desc: 'hőmérséklet Celsius-fokban (°C)'
          },
          {
            name: 'F',
            desc: 'hőmérséklet Fahrenheit-fokban (°F)'
          }
        ]
      },
      options: ['57 °F', '68 °F', '77 °F', '102,6 °F'],
      answer: '77 °F',
      keywords: ['képlet', 'behelyettesítés', 'műveleti sorrend'],
      solution: `Helyettesítsük be a $C = 25$ értéket a képletbe:
$$F = 1{,}8 \\cdot 25 + 32 = 45 + 32 = \\mathbf{77\\text{ °F}}$$

*A 102,6 °F akkor jön ki, ha tévesen összeadjuk a $25 + 32$-t és azt szorozzuk $1{,}8$-cal ($1{,}8 \\cdot 57 = 102{,}6$).*`
    }
  }
};
