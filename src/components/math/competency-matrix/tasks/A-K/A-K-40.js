export default {
  id: 'A-K-40',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.1',
      thinkingSub: '3.5',
      title: 'Melyik állítás hamis a síkidomokra?',
      difficulty: 5,
      scenario: 'A táblára négy síkidomot rajzoltunk: egy négyzetet, egy hosszúkás téglalapot, egy háromszöget és egy szabályos hatszöget.',
      question: 'Melyik állítás **hamis** (NEM igaz)?',
      visual: {
        type: 'figure',
        width: 12,
        height: 3.5,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.75],
              [2.5, 0.75],
              [2.5, 2.75],
              [0.5, 2.75]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [3.3, 1],
              [6.1, 1],
              [6.1, 2.5],
              [3.3, 2.5]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'polygon',
            points: [
              [6.9, 0.75],
              [9.1, 0.75],
              [8, 2.75]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [11.7, 1.75],
              [11.2, 2.62],
              [10.2, 2.62],
              [9.7, 1.75],
              [10.2, 0.88],
              [11.2, 0.88]
            ],
            fill: '#fce7f3',
            stroke: '#9d174d'
          }
        ]
      },
      options: [
        'Minden négyzet egyben téglalap is.',
        'A háromszögnek 3 csúcsa és 3 oldala van.',
        'A szabályos hatszög mind a 6 oldala egyenlő hosszú.',
        'Minden téglalapnak egyenlő hosszú mind a 4 oldala.'
      ],
      answer: 'Minden téglalapnak egyenlő hosszú mind a 4 oldala.',
      keywords: ['síkidomok', 'tulajdonságok', 'állítás'],
      solution: `Vizsgáljuk meg mindegyik állítást!

- **Igaz:** minden négyzetnek 4 derékszöge van, ezért minden négyzet egyben téglalap is.
- **Igaz:** a háromszögnek 3 csúcsa és 3 oldala van.
- **Igaz:** a szabályos sokszögek minden oldala egyenlő hosszú.
- **Hamis:** egy hosszúkás téglalapnak csak a szemközti oldalai egyenlők, a szomszédos oldalai különböző hosszúak.

Tehát az utolsó állítás hamis.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '3.3',
      title: 'Szabályos 12-szög',
      difficulty: 7,
      scenario: 'Egy **szabályos 12-szög** belső szögeit vizsgáljuk.',
      question: 'Mekkora a **szögek összege** és mekkora **egy szög**?',
      visual: {
        type: 'formula',
        text: 'szabályos 12-szög'
      },
      answer: 'Összeg: 1800°, egy szög: 150°',
      keywords: ['szög', 'sokszög'],
      solution: `Szögösszeg: $(12-2) \\cdot 180° = \\mathbf{1800°}$.

Egy szög: $\\dfrac{1800°}{12} = \\mathbf{150°}$.`
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '3.2',
      title: 'Hány oldalú a szabályos pavilon?',
      difficulty: 6,
      scenario: 'Egy kerti pavilon alaprajza szabályos sokszög. A kivitelező megmérte, hogy két szomszédos oldalfal egymással **150°**-os belső szöget zár be. A pavilon minden oldala **2,5 m** hosszú, és a tető alá körben LED-szalagot szerelnek.',
      question: 'Hány méter LED-szalag kell a pavilon teljes kerületére?',
      visual: {
        type: 'figure',
        width: 9,
        height: 5.5,
        shapes: [
          {
            kind: 'line',
            from: [1.5, 2],
            to: [4.5, 3.8],
            color: '#1e40af',
            width: 3
          },
          {
            kind: 'line',
            from: [4.5, 3.8],
            to: [7.5, 2],
            color: '#1e40af',
            width: 3
          },
          {
            kind: 'line',
            from: [1.5, 2],
            to: [0.8, 0.8],
            color: '#94a3b8',
            dashed: true,
            width: 2
          },
          {
            kind: 'line',
            from: [7.5, 2],
            to: [8.2, 0.8],
            color: '#94a3b8',
            dashed: true,
            width: 2
          },
          {
            kind: 'sector',
            c: [4.5, 3.8],
            r: 1.1,
            start: 211,
            end: 329,
            fill: '#fef08a',
            stroke: '#ca8a04'
          },
          {
            kind: 'text',
            at: [4.5, 2.3],
            text: '150°',
            size: 14,
            color: '#854d0e'
          },
          {
            kind: 'dim',
            from: [1.5, 2],
            to: [4.5, 3.8],
            text: '2,5 m',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [4.5, 3.8],
            to: [7.5, 2],
            text: '2,5 m',
            offset: 0.45
          }
        ]
      },
      options: ['25 m', '30 m', '35 m', '37,5 m'],
      answer: '30 m',
      keywords: ['szabályos sokszög', 'szögösszeg', 'külső szög'],
      solution: `**1. Az oldalszám meghatározása külső szöggel:**
Egy belső szög $150^\\circ$, ezért a mellette lévő **külső szög** $180^\\circ - 150^\\circ = 30^\\circ$.
Minden konvex sokszög külső szögeinek összege $360^\\circ$, így az oldalak száma:
$n = 360^\\circ : 30^\\circ = 12$ (szabályos 12-szög).

*(Ellenőrzés a belső szögösszeggel: $(12 - 2) \\cdot 180^\\circ : 12 = 1800^\\circ : 12 = 150^\\circ$.)*

**2. A pavilon kerülete:**
$K = 12 \\cdot 2{,}5 = \\mathbf{30\\text{ m}}$.

*A 37,5 m akkor adódna, ha 15 oldalúnak gondolnánk a 150°-os szögből.*`
    }
  }
};
