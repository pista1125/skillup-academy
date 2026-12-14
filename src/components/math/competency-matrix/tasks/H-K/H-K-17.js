export default {
  id: 'H-K-17',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '3.6',
      title: 'Gyufaszál-négyzetek',
      difficulty: 6,
      scenario: 'Anna gyufaszálakból egymáshoz csatlakozó négyzeteket rak ki egy sorba. 1 négyzethez **4**, 2 négyzethez **7**, 3 négyzethez **10** gyufaszál kell.',
      question: 'Hány gyufaszál kell **8** ilyen egymáshoz csatlakozó négyzethez?',
      visual: {
        type: 'figure',
        width: 11,
        height: 3,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 1],
              [1.5, 1],
              [1.5, 2],
              [0.5, 2]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'text',
            at: [1, 0.4],
            text: '1 négyzet (4)',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [3, 1],
              [4, 1],
              [4, 2],
              [3, 2]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'polygon',
            points: [
              [4, 1],
              [5, 1],
              [5, 2],
              [4, 2]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'text',
            at: [4, 0.4],
            text: '2 négyzet (7)',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [6.5, 1],
              [7.5, 1],
              [7.5, 2],
              [6.5, 2]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'polygon',
            points: [
              [7.5, 1],
              [8.5, 1],
              [8.5, 2],
              [7.5, 2]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'polygon',
            points: [
              [8.5, 1],
              [9.5, 1],
              [9.5, 2],
              [8.5, 2]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'text',
            at: [8, 0.4],
            text: '3 négyzet (10)',
            size: 11
          }
        ]
      },
      options: ['24 gyufaszál', '25 gyufaszál', '28 gyufaszál', '32 gyufaszál'],
      answer: '25 gyufaszál',
      keywords: ['gyufaszál', 'mintázat', 'szabálykövetés'],
      solution: `Az első négyzethez **4 gyufaszál** kell. Minden további négyzethez már csak **3 új gyufaszál** kell, mert a bal oldali fala közös az előző négyzettel!

8 négyzethez az első után még 7 új négyzetet teszünk hozzá:
4 + 7 · 3 = 4 + 21 = **25 gyufaszál**.

Másképp: a bal szélen van 1 kezdő gyufaszál, és minden négyzet 3-at ad hozzá: 1 + 8 · 3 = **25 gyufaszál**.

*Vigyázz: 8 · 4 = 32 csak akkor lenne igaz, ha a négyzetek nem érnének össze!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Sorozat összege',
      difficulty: 7,
      scenario: 'Valaki az első hónapban 100 Ft-ot tesz félre, és minden hónapban 100 Ft-tal többet, mint az előzőben.',
      question: 'Mennyit gyűjt **10 hónap** alatt?',
      visual: {
        type: 'table',
        caption: 'Befizetések',
        headers: ['Hónap', '1', '2', '3', '...', '10'],
        rows: [
          ['Összeg', '100 Ft', '200 Ft', '300 Ft', '...', '1000 Ft']
        ]
      },
      options: ['5000 Ft', '5500 Ft', '6000 Ft', '11 000 Ft'],
      answer: '5500 Ft',
      keywords: ['sorozat', 'összeg'],
      solution: `$a_{10} = 100 + 9 \\cdot 100 = 1000$.

$S = \\dfrac{(100+1000) \\cdot 10}{2} = 5500$.

**5500 Ft.**`
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.6',
      title: 'Tíznapos olvasási kihívás',
      difficulty: 7,
      scenario: 'Peti egy **365 oldalas** regényt pontosan **10 nap** alatt olvas el. Az 1. napon elolvas valamennyi oldalt, majd minden következő napon pontosan **5 oldallal többet**, mint az előző napon.',
      question: 'Hány oldalt olvasott el Peti az **utolsó (10.) napon**?',
      visual: {
        type: 'table',
        caption: 'Olvasási terv (10 nap, összesen 365 oldal)',
        headers: ['Nap', '1.', '2.', '3.', '…', '10.'],
        rows: [
          ['Oldalszám', 'x', 'x + 5', 'x + 10', '…', 'x + 45']
        ]
      },
      options: ['14 oldal', '54 oldal', '59 oldal', '64 oldal'],
      answer: '59 oldal',
      keywords: ['számtani sorozat', 'sorozat összege', 'egyenlet'],
      solution: `Legyen az 1. napon olvasott oldalszám $x$. A 10. napon $x + 9 \\cdot 5 = x + 45$ oldalt olvas.

**A 10 nap összegének képlete:**
$$S_{10} = \\frac{10 \\cdot (x + x + 45)}{2} = 5 \\cdot (2x + 45) = 10x + 225.$$

**Egyenlet:**
$$10x + 225 = 365$$
$$10x = 140 \\Rightarrow x = 14\\text{ oldal (1. nap)}.$$

**A 10. nap oldalszáma:** $14 + 45 = \\mathbf{59\\text{ oldal}}$.

*A 14 oldal az 1. nap eredménye, a 64 oldal pedig tipikus hiba, ha a 10. napra $x + 10 \\cdot 5$-öt írunk $x + 9 \\cdot 5$ helyett.*`
    }
  }
};
