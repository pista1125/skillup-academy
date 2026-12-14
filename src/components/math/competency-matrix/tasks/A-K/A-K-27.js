export default {
  id: 'A-K-27',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Kerti tó területének becslése',
      difficulty: 5,
      scenario: 'A négyzethálón egy kerti tó alaprajza látható. Egy kis négyzet **1 m²**. Becsléskor a teljesen lefedett négyzeteket egésznek, a félig lefedett négyzeteket **félnek** számoljuk.',
      question: 'Mekkora a kerti tó területe?',
      visual: {
        type: 'figure',
        width: 7,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 1],
              [5, 1],
              [6, 2],
              [6, 3],
              [5, 4],
              [2, 4],
              [1, 3],
              [1, 2]
            ],
            fill: '#bae6fd',
            stroke: '#0369a1'
          }
        ]
      },
      options: ['11 m²', '13 m²', '15 m²', '17 m²'],
      answer: '13 m²',
      keywords: ['terület', 'becslés', 'négyzetháló'],
      solution: `Számoljuk meg külön a teljes és a fél négyzeteket!

- **Teljes négyzetek:** az alsó sorban 3, a középső sorban 5, a felső sorban 3 → 3 + 5 + 3 = **11 teljes négyzet**.
- **Fél négyzetek:** a négy sarokban 1-1 fél négyzet van, vagyis **4 fél négyzet** = 2 egész négyzet.

Összesen 11 + 2 = **13 m²**.

*Vigyázz: a 15 m² a teljes befoglaló téglalap területe (5 · 3 = 15), abból le kell vonni a négy levágott sarkot!*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.3',
      title: 'Tó területének becslése',
      difficulty: 6,
      scenario: 'Egy tó körvonalát rácsra rajzoljuk. A teljesen belül lévő mezők száma **32**, a részben belül lévőké **14**.',
      question: 'Mekkora a tó **becsült területe** rácsegységben (részben belül lévők fele számít)?',
      visual: {
        type: 'grid',
        w: 10,
        h: 8,
        shadedCells: [
          [2, 2],
          [3, 2],
          [4, 2]
        ]
      },
      answer: '39 rácsegység',
      keywords: ['terület', 'becslés', 'rács'],
      solution: '$T \\approx 32 + \\dfrac{14}{2} = 32 + 7 = \\mathbf{39}$ rácsegység.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Horgásztó területe méretarányos rácson',
      difficulty: 5,
      scenario: 'Egy **1 : 5000** méretarányú térképen **1 cm × 1 cm**-es rácshálót fektetnek egy horgásztóra. A zölddel satírozott **17** négyzet teljesen a tavon belül van, a partvonal pedig további **14** négyzetet részben érint (ezeket fél négyzetnek számoljuk).',
      question: 'Mekkora a horgásztó becsült területe **hektárban**? ($1\\text{ ha} = 10\\,000\\text{ m}^2$)',
      visual: {
        type: 'grid',
        w: 8,
        h: 6,
        shadedCells: [
          [2, 1],
          [3, 1],
          [4, 1],
          [1, 2],
          [2, 2],
          [3, 2],
          [4, 2],
          [5, 2],
          [1, 3],
          [2, 3],
          [3, 3],
          [4, 3],
          [5, 3],
          [6, 3],
          [2, 4],
          [3, 4],
          [4, 4]
        ]
      },
      options: ['4,25 ha', '6 ha', '7,75 ha', '60 ha'],
      answer: '6 ha',
      keywords: ['területbecslés', 'méretarány', 'hektár'],
      solution: `**1. Becsült négyzetek száma:** $17 + 14 : 2 = 17 + 7 = 24$ négyzet.

**2. Egy rácsnégyzet valódi területe:** $1\\text{ cm}$ a térképen $5000\\text{ cm} = 50\\text{ m}$ a valóságban.
Egy négyzet területe: $50 \\cdot 50 = 2500\\text{ m}^2 = 0{,}25\\text{ ha}$.

**3. A tó területe:** $24 \\cdot 2500 = 60\\,000\\text{ m}^2 = \\mathbf{6\\text{ ha}}$.

*A 4,25 ha a peremnégyzetek nélkül, a 7,75 ha a peremnégyzeteket egésznek számolva, a 60 ha pedig $1000$-es váltószámmal adódna.*`
    }
  }
};
