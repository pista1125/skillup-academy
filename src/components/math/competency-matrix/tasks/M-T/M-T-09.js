export default {
  id: 'M-T-09',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '1.4',
      title: 'Osztályterem kerülete',
      difficulty: 2,
      scenario: 'Egy téglalap alakú osztályterem **9 m** hosszú és **6 m** széles.',
      question: 'Mekkora az osztályterem **kerülete**?',
      visual: {
        type: 'rectangle',
        widthM: 9,
        heightM: 6,
        label: 'osztályterem',
        fill: '#e0f2fe',
        unit: 'm'
      },
      options: ['15 m', '24 m', '30 m', '54 m'],
      answer: '30 m',
      keywords: ['kerület', 'téglalap'],
      solution: `A téglalap szemközti oldalai egyenlők, ezért mind a négy oldalt összeadjuk:

9 + 6 + 9 + 6 = **30 m**.

*Az 54 m² a terület lenne (9 · 6), nem a kerület.*`
    },
    6: {
      contentSub: '1.2.6',
      thinkingSub: '1.4',
      title: 'Kerület képlete',
      difficulty: 2,
      scenario: 'A téglalap kerületét a $K = 2 \\cdot (a + b)$ képlettel számoljuk. Egy tanteremben $a = 6$ m, $b = 4$ m.',
      question: 'Mekkora a terem kerülete?',
      visual: {
        type: 'formula',
        formula: 'K = 2 · (a + b)',
        variables: [
          {
            name: 'a',
            desc: 'téglalap egyik oldala (m)'
          },
          {
            name: 'b',
            desc: 'téglalap másik oldala (m)'
          }
        ],
        example: {
          a: 6,
          b: 4
        }
      },
      options: ['10 m', '20 m', '24 m', '48 m'],
      answer: '20 m',
      keywords: ['behelyettesítés', 'kerület'],
      solution: `**Behelyettesítés a képletbe:**

$$K = 2 \\cdot (a + b) = 2 \\cdot (6 + 4) = 2 \\cdot 10 = 20\\ \\text{m}.$$

**A helyes válasz: 20 m.**`
    },
    8: {
      contentSub: '1.2.6',
      thinkingSub: '1.4',
      title: 'Mozgási energia képlete',
      difficulty: 3,
      scenario: 'Fizikából ismert, hogy egy mozgó test mozgási energiája (joule-ban, J) a mellékelt képlettel számítható ki.',
      question: 'Mennyi egy **4 kg** tömegű, **5 m/s** sebességgel haladó test mozgási energiája?',
      visual: {
        type: 'formula',
        formula: 'E = 0,5 · m · v²',
        variables: [
          {
            name: 'm',
            desc: 'a test tömege (kg)'
          },
          {
            name: 'v',
            desc: 'a test sebessége (m/s)'
          }
        ]
      },
      options: ['50 J', '100 J', '20 J', '40 J'],
      answer: '50 J',
      keywords: ['képlet', 'behelyettesítés', 'hatványozás'],
      solution: `Helyettesítsük be $m = 4$ és $v = 5$ értékeket a képletbe (először a négyzetre emelést végezzük el!):

$E = 0{,}5 \\cdot 4 \\cdot 5^2 = 0{,}5 \\cdot 4 \\cdot 25 = 2 \\cdot 25 = \\mathbf{50}\\text{ J}$.

*A 100 J akkor adódik, ha kimarad a 0,5-ös szorzó; a 20 J pedig akkor, ha a sebességet 2-vel szorozzuk négyzetre emelés helyett.*`
    }
  }
};
