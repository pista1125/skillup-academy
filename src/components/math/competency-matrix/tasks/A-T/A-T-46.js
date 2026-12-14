export default {
  id: 'A-T-46',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.5',
      title: 'Konyhapadló burkolása',
      difficulty: 4,
      scenario: 'A konyhapadló **3 m** hosszú és **2 m** széles. **1 dm** oldalú négyzet alakú kis lapokkal rakják ki. (1 m = 10 dm)',
      question: 'Hány darab 1 dm oldalú lapra van szükség?',
      visual: {
        type: 'rectangle',
        widthM: 3,
        heightM: 2,
        label: 'konyhapadló',
        fill: '#e0f2fe',
        unit: 'm'
      },
      options: ['60 db', '100 db', '600 db', '6000 db'],
      answer: '600 db',
      keywords: ['mértékegység', 'terület', 'lefedés'],
      solution: `Váltsuk át a padló méreteit deciméterbe!

- hosszúság: 3 m = **30 dm**
- szélesség: 2 m = **20 dm**

Egy sorba 30 lap fér, és 20 sor van: 30 · 20 = **600 db** lap.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Csempefedés — darabszám',
      difficulty: 3,
      scenario: 'Egy **2 m × 1 m** felületet **1 dm × 1 dm**-es csempékkel burkolunk.',
      question: 'Hány csempe kell? (1 m = 10 dm)',
      visual: {
        type: 'rectangle',
        widthM: 20,
        heightM: 10,
        label: 'fal (dm)',
        fill: '#b0d8ff',
        unit: 'dm'
      },
      options: ['20', '100', '200', '400'],
      answer: '200',
      keywords: ['terület', 'burkolás'],
      solution: 'A fal **20 dm × 10 dm = 200 dm²**. Egy csempe **1 dm²**. Szükséges csempe: $\\mathbf{200}$ db.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Kör alakú virágágyás területe',
      difficulty: 4,
      scenario: 'Egy közparkban kör alakú virágágyást létesítenek, amelynek sugara **4 m**.',
      question: 'Mekkora a virágágyás területe? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        shapes: [
          {
            kind: 'circle',
            c: [4, 3],
            r: 2.3,
            fill: '#bbf7d0',
            stroke: '#15803d'
          },
          {
            kind: 'point',
            at: [4, 3],
            color: '#0f172a'
          },
          {
            kind: 'line',
            from: [4, 3],
            to: [6.3, 3],
            color: '#dc2626',
            width: 2.5
          },
          {
            kind: 'dim',
            from: [4, 3],
            to: [6.3, 3],
            text: 'r = 4 m',
            offset: 0.45
          }
        ]
      },
      options: ['12,56 m²', '25,12 m²', '50,24 m²', '200,96 m²'],
      answer: '50,24 m²',
      keywords: ['kör', 'terület', 'sugár'],
      solution: `A kör területe: $T = r^2 \\cdot \\pi$.

Behelyettesítve ($r = 4$ m, $\\pi \\approx 3{,}14$):

$T \\approx 4^2 \\cdot 3{,}14 = 16 \\cdot 3{,}14 = \\mathbf{50{,}24}$ m².

*A 25,12 m a kör kerülete ($2 \\cdot 4 \\cdot 3{,}14$), a 200,96 m² pedig a $d = 8$ m-rel számolt téves érték ($8^2 \\cdot 3{,}14$).*`
    }
  }
};
