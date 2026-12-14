export default {
  id: 'H-K-18',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '3.1',
      title: 'Olvasási napló szabálya',
      difficulty: 5,
      scenario: 'Dóri minden este felírja, hányadik oldalig jutott a könyvében. Az első 5 este számai láthatók a sorozatban.',
      question: 'Ha ugyanezzel a szabállyal folytatja, a **7. estén** (a kérdőjel **utáni** napon) hányadik oldalig jut el?',
      visual: {
        type: 'sequence',
        elements: [2, 4, 7, 11, 16, '?']
      },
      options: ['22. oldal', '28. oldal', '29. oldal', '30. oldal'],
      answer: '29. oldal',
      keywords: ['számsorozat', 'növekvő különbség', 'szabálykövetés'],
      solution: `Vizsgáljuk meg, mennyivel nőnek az egymást követő számok!

- 2 → 4: **+2**
- 4 → 7: **+3**
- 7 → 11: **+4**
- 11 → 16: **+5**

A különbség minden este 1-gyel nagyobb! Folytassuk a sort:
- 6. este (a kérdőjel helye): 16 + 6 = **22. oldal**
- 7. este: 22 + 7 = **29. oldal**

*Vigyázz: a 22. oldal a 6. este eredménye — a kérdés a 7. estére kérdez!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Sorozat összege',
      difficulty: 7,
      scenario: 'Valaki az első hónapban 50 Ft-ot tesz félre, és minden hónapban 50 Ft-tal többet, mint az előzőben.',
      question: 'Mennyit gyűjt **20 hónap** alatt?',
      visual: {
        type: 'table',
        caption: 'Befizetések',
        headers: ['Hónap', '1', '2', '3', '...', '20'],
        rows: [
          ['Összeg', '50 Ft', '100 Ft', '150 Ft', '...', '1000 Ft']
        ]
      },
      options: ['11 000 Ft', '11 500 Ft', '12 000 Ft', '23 000 Ft'],
      answer: '11 500 Ft',
      keywords: ['sorozat', 'összeg'],
      solution: `$a_{20} = 50 + 19 \\cdot 50 = 1000$.

$S = \\dfrac{(50+1000) \\cdot 20}{2} = 11500$.

**11 500 Ft.**`
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '3.6',
      title: 'Fehér csempék szürke keretben',
      difficulty: 7,
      scenario: 'Négyzet alakú fehér csempékből $n \\times n$-es belső négyzetet rakunk ki, majd egyetlen sor szürke csempével körbekeretezzük. Az 1. mintában ($1 \\times 1$ fehér) 8 szürke, a 2. mintában ($2 \\times 2$ fehér) 12 szürke, a 3. mintában ($3 \\times 3$ fehér) 16 szürke csempe alkotja a keretet.',
      question: 'Hány **fehér** csempe van abban a mintában, amelyben a szürke kerethez pontosan **60 csempét** használtak fel?',
      visual: {
        type: 'figure',
        width: 14,
        height: 5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 1],
              [3, 1],
              [3, 4],
              [0, 4]
            ],
            fill: '#cbd5e1',
            stroke: '#475569'
          },
          {
            kind: 'polygon',
            points: [
              [1, 2],
              [2, 2],
              [2, 3],
              [1, 3]
            ],
            fill: '#ffffff',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [1.5, 0.4],
            text: 'n = 1 (8 szürke)',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [4, 0.5],
              [8, 0.5],
              [8, 4.5],
              [4, 4.5]
            ],
            fill: '#cbd5e1',
            stroke: '#475569'
          },
          {
            kind: 'polygon',
            points: [
              [5, 1.5],
              [7, 1.5],
              [7, 3.5],
              [5, 3.5]
            ],
            fill: '#ffffff',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [6, 0],
            text: 'n = 2 (12 szürke)',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [9, 0],
              [14, 0],
              [14, 5],
              [9, 5]
            ],
            fill: '#cbd5e1',
            stroke: '#475569'
          },
          {
            kind: 'polygon',
            points: [
              [10, 1],
              [13, 1],
              [13, 4],
              [10, 4]
            ],
            fill: '#ffffff',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [11.5, -0.5],
            text: 'n = 3 (16 szürke)',
            size: 11
          }
        ]
      },
      options: ['169 db', '196 db', '225 db', '256 db'],
      answer: '196 db',
      keywords: ['mintázat', 'általános szabály', 'négyzetszám'],
      solution: `**1. A szürke keret szabálya:**
A belső négyzet 4 oldala mentén $4 \\cdot n$ szürke csempe van, plusz a 4 sarokban 4 darab:
$$\\text{szürke} = 4n + 4.$$

**2. A belső négyzet oldalhossza ($n$):**
$$4n + 4 = 60 \\Rightarrow 4n = 56 \\Rightarrow n = 14.$$

**3. A fehér csempék száma:**
$$n^2 = 14^2 = \\mathbf{196\\text{ db}}.$$

*A 225 ($15^2$) akkor adódik, ha megfeledkezünk a 4 sarokcsempéről ($60 : 4 = 15$); a 256 ($16^2$) a teljes, kerettel együtt mért $(n + 2)^2$ csempeszám.*`
    }
  }
};
