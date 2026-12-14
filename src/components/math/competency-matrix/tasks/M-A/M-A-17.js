export default {
  id: 'M-A-17',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '2.3',
      title: 'Csokoládé megosztása',
      difficulty: 3,
      scenario: 'Egy **16 kockából** álló csokoládé **negyedét** megette Dóri, majd az egész tábla **felét** odaadta az öccsének.',
      question: 'Hány kocka csokoládé maradt meg?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [5, 1],
              [5, 5],
              [1, 5]
            ],
            fill: '#d6b38c',
            stroke: '#78350f'
          }
        ]
      },
      options: ['2 kocka', '4 kocka', '6 kocka', '8 kocka'],
      answer: '4 kocka',
      keywords: ['törtrész', 'negyed', 'fél', 'osztás'],
      solution: `Számoljuk ki külön-külön a törtrészeket a 16 kockából!

- Dóri része (negyede): 16 : 4 = **4 kocka**.
- Öccse része (fele): 16 : 2 = **8 kocka**.

Összesen elfogyott és elajándékozott: 4 + 8 = 12 kocka.
Megmaradt: 16 − 12 = **4 kocka**.`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: '25% kedvezmény — 12 000 Ft',
      difficulty: 4,
      scenario: 'Egy termék eredeti ára **12 000 Ft**, most **25% kedvezményt** adnak rá.',
      question: 'Mennyibe kerül a kedvezmény után?',
      visual: {
        type: 'priceTag',
        original: 12000,
        discountPercent: 25,
        currency: 'Ft'
      },
      options: ['8500 Ft', '9000 Ft', '9500 Ft', '10 000 Ft'],
      answer: '9000 Ft',
      keywords: ['százalékszámítás', 'kedvezmény'],
      solution: `Kedvezmény: $12000 \\cdot \\tfrac{25}{100} = 3000$ Ft.

Fizetendő: $12000 - 3000 = 9000$ Ft.

**A helyes válasz: 9000 Ft.**`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Konyhaszekrények összeválogatása',
      difficulty: 6,
      scenario: 'Dávid egy **310 cm** hosszú fal mellé szeretne konyhaszekrényeket tenni egymás mellé, és legfeljebb **240 000 Ft**-ot szán a vásárlásra. A választható elemek adatait a táblázat mutatja.',
      question: 'A megadott négy összeállítás közül **melyik fér el** a falon és **fér bele** a 240 000 Ft-os keretbe is?',
      visual: {
        type: 'table',
        caption: 'Konyhai elemek',
        headers: ['Elem', 'Szélesség', 'Ár'],
        rows: [
          ['Mosogatós (M)', '80 cm', '65 000 Ft'],
          ['Fiókos (F)', '60 cm', '55 000 Ft'],
          ['Polcos (P)', '50 cm', '35 000 Ft'],
          ['Kamraszekrény (K)', '70 cm', '72 000 Ft']
        ]
      },
      options: ['1 M + 2 F + 2 P', '1 M + 1 F + 2 P + 1 K', '1 M + 1 F + 3 P', '1 M + 5 P'],
      answer: '1 M + 1 F + 3 P',
      keywords: ['műveletsor', 'költségkeret', 'feltételvizsgálat'],
      solution: `Ellenőrizzük mindkét feltételt (szélesség $\\le 310$ cm és ár $\\le 240\\,000$ Ft):

- **1 M + 2 F + 2 P:** $80 + 2\\cdot 60 + 2\\cdot 50 = 300$ cm (jó), ár: $65 + 110 + 70 = 245$ ezer Ft (túl drága).
- **1 M + 1 F + 2 P + 1 K:** $80 + 60 + 100 + 70 = 310$ cm (jó), ár: $65 + 55 + 70 + 72 = 262$ ezer Ft (túl drága).
- **1 M + 1 F + 3 P:** $80 + 60 + 150 = 290$ cm ($\\le 310$), ár: $65 + 55 + 105 = 225$ ezer Ft ($\\le 240$) — **mindkettő teljesül!**
- **1 M + 5 P:** $80 + 250 = 330$ cm (nem fér el), ár: $65 + 175 = 240$ ezer Ft (jó).

*Az 1 M + 5 P pontosan belefér az árkeretbe, de 20 cm-rel lelóg a falról.*`
    }
  }
};
