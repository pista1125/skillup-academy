export default {
  id: 'H-K-21',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.2',
      thinkingSub: '3.5',
      title: 'Fagyieladás és hőmérséklet',
      difficulty: 5,
      scenario: 'A fagyizóban négy napon feljegyezték a délutáni hőmérsékletet és az eladott fagyi mennyiségét.',
      question: 'Melyik állítás **HAMIS** a táblázat adatai alapján?',
      visual: {
        type: 'table',
        caption: 'Hőmérséklet és fagyieladás',
        headers: ['Nap', 'Hőmérséklet', 'Eladott fagyi'],
        rows: [
          ['Hétfő', '22 °C', '80 gombóc'],
          ['Kedd', '26 °C', '140 gombóc'],
          ['Szerda', '20 °C', '60 gombóc'],
          ['Csütörtök', '30 °C', '200 gombóc']
        ]
      },
      options: [
        'Minél melegebb volt, annál több gombóc fagyi fogyott.',
        'Csütörtökön 140 gombóccal több fogyott, mint szerdán.',
        'Hétfőn és szerdán együtt pontosan annyi fogyott, mint kedden.',
        'Minden 2 °C melegedésre mindig pontosan 20 gombóccal több fogyott.'
      ],
      answer: 'Minden 2 °C melegedésre mindig pontosan 20 gombóccal több fogyott.',
      keywords: ['táblázat', 'állítás értékelése', 'összefüggés'],
      solution: `Ellenőrizzük sorban az állításokat!

1. Hőmérséklet szerint rendezve: 20 °C → 60, 22 °C → 80, 26 °C → 140, 30 °C → 200 gombóc. Valóban nő, tehát **igaz**.
2. Csütörtök − szerda: 200 − 60 = 140 gombóc → **igaz**.
3. Hétfő + szerda: 80 + 60 = 140 gombóc, ami megegyezik keddel → **igaz**.
4. Nézzük a 4. állítást: 20 °C-ról 22 °C-ra (+2 °C) valóban 20 gombóccal nőtt (60 → 80). De 22 °C-ról 26 °C-ra (+4 °C, vagyis kétszer 2 °C) már **60 gombóccal** nőtt (80 → 140), nem 40-nel! Ez az állítás tehát **hamis**.

*Vigyázz: ha egy szabályszerűség az első két adatnál teljesül, attól még a többi adatnál is ellenőrizni kell!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Napsütés × Fagylaltfogyás',
      difficulty: 6,
      scenario: 'A pontdiagram egy fagylaltozó napi eladását (liter) mutatja a napsütés óraszámához képest.',
      question: 'Milyen **összefüggés** látható?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Napsütés (óra)',
        yLabel: 'Fagylalt (L)',
        xMin: 0,
        xMax: 14,
        yMin: 0,
        yMax: 60,
        points: [
          {
            x: 2,
            y: 8
          },
          {
            x: 4,
            y: 15
          },
          {
            x: 6,
            y: 22
          },
          {
            x: 7,
            y: 28
          },
          {
            x: 8,
            y: 34
          },
          {
            x: 10,
            y: 44
          },
          {
            x: 12,
            y: 52
          }
        ]
      },
      options: [
        'Több napsütés → több fagylalt',
        'Napsütés nő → Fogyás csökken',
        'Nincs kapcsolat',
        'Fordított arány'
      ],
      answer: 'Több napsütés → több fagylalt',
      keywords: ['pontdiagram', 'egyenes'],
      solution: 'A pontok trendje: **Több napsütés → több fagylalt**.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '3.2',
      title: 'Nettó ár és kétféle áfakulcs',
      difficulty: 6,
      scenario: 'Egy fülhallgató **27% ÁFÁ-val** növelt (bruttó) ára itthon **31 750 Ft**. Egy másik országban ugyanerre a nettó árra csak **18% ÁFA** rakódik.',
      question: 'Mennyivel lenne olcsóbb a fülhallgató a 18%-os ÁFÁ-val?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Bruttó ár (27% ÁFA)',
            price: '31 750 Ft'
          },
          {
            label: 'Másik ország (18% ÁFA)',
            price: '? Ft'
          }
        ]
      },
      options: ['1 950 Ft', '2 250 Ft', '2 500 Ft', '2 858 Ft'],
      answer: '2 250 Ft',
      keywords: ['százalékalap', 'ÁFA', 'nettó ár', 'különbség'],
      solution: `**1. A nettó ár (100%) kiszámítása:**
A $31\\,750\\text{ Ft}$ a nettó ár $127\\%$-a:
$$\\text{nettó} = \\frac{31\\,750}{1{,}27} = 25\\,000\\text{ Ft}.$$

**2. A 18%-os bruttó ár és a különbség:**
$$25\\,000 \\cdot 1{,}18 = 29\\,500\\text{ Ft}.$$
$$31\\,750 - 29\\,500 = \\mathbf{2\\,250\\text{ Ft}}$$
(vagy közvetlenül: a nettó ár $27\\% - 18\\% = 9\\%$-a, azaz $25\\,000 \\cdot 0{,}09 = 2\\,250\\text{ Ft}$).

*A 2 858 Ft tipikus hiba: a bruttó árból ($31\\,750\\text{ Ft}$) számol $9\\%$-ot, holott az ÁFA mindig a nettó árra vetül.*`
    }
  }
};
