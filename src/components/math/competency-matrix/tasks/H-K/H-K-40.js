export default {
  id: 'H-K-40',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '3.5',
      title: 'Hőmérséklet és limonádé',
      difficulty: 5,
      scenario: 'A táblázat egy strandbüfé déli hőmérsékletét és az aznap eladott limonádék számát mutatja.',
      question: 'Melyik állítás **hamis** a táblázat alapján?',
      visual: {
        type: 'table',
        caption: 'Hőmérséklet és limonádé-eladás',
        headers: ['Hőmérséklet', '20 °C', '22 °C', '24 °C', '26 °C', '28 °C'],
        rows: [
          ['Eladott pohár', '15', '25', '35', '45', '55']
        ]
      },
      options: [
        'Minden 2 °C-os emelkedésnél 10 pohárral több limonádé fogyott.',
        '28 °C-on 40 pohárral többet adtak el, mint 20 °C-on.',
        'Ha a szabály folytatódik, 30 °C-on 65 pohár fogyna.',
        'A 26 °C-os napon kétszer annyi limonádé fogyott, mint 22 °C-on.'
      ],
      answer: 'A 26 °C-os napon kétszer annyi limonádé fogyott, mint 22 °C-on.',
      keywords: ['táblázat', 'összefüggés', 'hamis állítás'],
      solution: `Ellenőrizzük sorban az állításokat:

1. 15 → 25 → 35 → 45 → 55: valóban 10-zel nő minden 2 °C-nál (igaz).
2. 55 − 15 = 40 pohárral több (igaz).
3. 55 + 10 = 65 pohár (igaz).
4. 22 °C-on 25 pohár fogyott, ennek kétszerese 2 · 25 = 50 pohár, de 26 °C-on csak **45 pohár** fogyott — ez az állítás **hamis**!

*Vigyázz: a kérdés a **hamis** állítást keresi, nem az igazat!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Hőmérséklet × Jégteafogyás',
      difficulty: 6,
      scenario: 'A pontdiagram egy büfé napi átlaghőmérsékletét (°C) és jégtea eladását (db) mutatja.',
      question: 'Milyen az **összefüggés**?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Hőmérséklet (°C)',
        yLabel: 'Jégtea (db)',
        xMin: 15,
        xMax: 38,
        yMin: 0,
        yMax: 180,
        points: [
          {
            x: 17,
            y: 25
          },
          {
            x: 20,
            y: 45
          },
          {
            x: 23,
            y: 70
          },
          {
            x: 26,
            y: 95
          },
          {
            x: 28,
            y: 120
          },
          {
            x: 31,
            y: 140
          },
          {
            x: 34,
            y: 170
          }
        ]
      },
      options: ['Melegebb → több jégtea', 'Hőmérséklet nő → eladás csökken', 'Nincs kapcsolat', 'U-alakú'],
      answer: 'Melegebb → több jégtea',
      keywords: ['pontdiagram', 'egyenes'],
      solution: 'A pontok trendje: **Melegebb → több jégtea**.'
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '3.2',
      title: 'Hőmérséklet és fagylaltbevétel',
      difficulty: 5,
      scenario: 'Egy cukrászda adatai szerint $16\\,^\\circ\\text{C}$ és $32\\,^\\circ\\text{C}$ között a napi eladott fagylaltgombócok száma lineárisan függ a déli hőmérséklettől: $16\\,^\\circ\\text{C}$-on **120**, $24\\,^\\circ\\text{C}$-on **280**, $32\\,^\\circ\\text{C}$-on **440** gombóc fogy. Egy gombóc ára **550 Ft**.',
      question: 'Mennyi napi bevételre számíthat a cukrászda e szabály alapján egy **29 °C-os** napon?',
      visual: {
        type: 'scatterPlot',
        xMin: 14,
        xMax: 34,
        yMin: 100,
        yMax: 460,
        xLabel: 'Déli hőmérséklet (°C)',
        yLabel: 'Eladott gombócok (db)',
        points: [
          {
            x: 16,
            y: 120
          },
          {
            x: 20,
            y: 200
          },
          {
            x: 24,
            y: 280
          },
          {
            x: 28,
            y: 360
          },
          {
            x: 32,
            y: 440
          }
        ]
      },
      options: ['198 000 Ft', '203 500 Ft', '209 000 Ft', '214 500 Ft'],
      answer: '209 000 Ft',
      keywords: ['lineáris függvény', 'meredekség', 'bevétel'],
      solution: `**1. Növekedési ütem (meredekség):**
$$\\frac{280 - 120}{24 - 16} = \\frac{160}{8} = 20\\text{ gombóc / }^\\circ\\text{C}.$$

**2. Eladott gombócok száma $29\\,^\\circ\\text{C}$-on:**
$24\\,^\\circ\\text{C}$-hoz képest $+5\\,^\\circ\\text{C}$ a különbség:
$$280 + 5 \\cdot 20 = 380\\text{ gombóc}.$$

**3. Napi bevétel:**
$$380 \\cdot 550 = \\mathbf{209\\,000\\text{ Ft}}.$$

*A 198 000 Ft a 28 °C-os érték (360 gombóc), a 214 500 Ft pedig 390 gombóc bevétele.*`
    }
  }
};
