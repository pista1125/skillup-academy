export default {
  id: 'S-K-09',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.2',
      thinkingSub: '3.5',
      title: 'Szavazás az osztálypólóról',
      difficulty: 4,
      scenario: 'Az osztálykirándulásra közös pólószínt választottak a gyerekek. Mindenki pontosan egyszer szavazott.',
      question: 'Melyik állítás **HAMIS** a diagram alapján?',
      visual: {
        type: 'barChart',
        xLabel: 'Pólószín',
        yLabel: 'Szavazat (db)',
        yMax: 14,
        bars: [
          {
            label: 'Kék',
            value: 12,
            color: '#2563eb'
          },
          {
            label: 'Piros',
            value: 6,
            color: '#ef4444'
          },
          {
            label: 'Zöld',
            value: 4,
            color: '#16a34a'
          },
          {
            label: 'Sárga',
            value: 2,
            color: '#eab308'
          }
        ]
      },
      options: [
        'Pontosan a gyerekek fele a kék pólóra szavazott.',
        'A piros pólóra kétszer annyian szavaztak, mint a zöldre.',
        'A zöldre és a sárgára együtt ugyanannyian szavaztak, mint a pirosra.',
        'Összesen 24 gyerek szavazott.'
      ],
      answer: 'A piros pólóra kétszer annyian szavaztak, mint a zöldre.',
      keywords: ['oszlopdiagram', 'állítás értékelése', 'adatleolvasás'],
      solution: `Számoljuk ki először az összes szavazatot:
12 + 6 + 4 + 2 = **24 gyerek** → a 4. állítás igaz.

- Kék: 12 szavazat, ami pontosan a 24 fele → az 1. állítás igaz.
- Zöld + Sárga = 4 + 2 = 6, ami egyenlő a pirossal (6) → a 3. állítás igaz.
- A zöld 4 szavazatot kapott, ennek a kétszerese 2 · 4 = 8 lenne, de a piros csak 6-ot kapott → tehát a **2. állítás hamis**.

*Vigyázz: a kérdés a HAMIS állítást keresi — mindig olvasd el pontosan, igazat vagy hamisat kérnek!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Igaz állítások a szavazásról',
      difficulty: 7,
      scenario: 'A 6. évfolyam **60 tanulója** szavazott arról, milyen legyen az osztálybuli tematikája. Az eredményeket kördiagram mutatja. Vizsgáld meg az állításokat!',
      question: 'Melyik állítás **IGAZ** a diagram alapján?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Halloween (40%)',
            value: 40,
            color: '#f97316'
          },
          {
            label: 'Disco (30%)',
            value: 30,
            color: '#ec4899'
          },
          {
            label: 'Retro (20%)',
            value: 20,
            color: '#8b5cf6'
          },
          {
            label: 'Sport (10%)',
            value: 10,
            color: '#22c55e'
          }
        ]
      },
      options: [
        'A Halloweent a tanulók több mint fele választotta.',
        'A Sportra 10 tanuló szavazott.',
        'A Disco és a Retro együtt több szavazatot kapott, mint a Halloween.',
        'A Retro és a Sport együtt a tanulók felét tette ki.'
      ],
      answer: 'A Disco és a Retro együtt több szavazatot kapott, mint a Halloween.',
      keywords: ['logika', 'kördiagram', 'százalékszámítás', 'igaz-hamis'],
      solution: `**Százalékok tanulószámra váltása (60 fő):**

- Halloween: $60 \\cdot 0{,}40 = 24$ fő
- Disco: $60 \\cdot 0{,}30 = 18$ fő
- Retro: $60 \\cdot 0{,}20 = 12$ fő
- Sport: $60 \\cdot 0{,}10 = 6$ fő

**Állítások vizsgálata:**

1. *Halloween > a tanulók fele?* → $24 > 30$? **HAMIS** (24 < 30).
2. *Sport = 10 fő?* → $60 \\cdot 10\\% = 6$, nem 10. **HAMIS.**
3. *Disco + Retro > Halloween?* → $18 + 12 = 30$, Halloween = $24$. $30 > 24$ ✓ **IGAZ.**
4. *Retro + Sport = fele?* → $12 + 6 = 18$, fele = $30$. $18 \\neq 30$. **HAMIS.**

**A helyes válasz: „A Disco és a Retro együtt több szavazatot kapott, mint a Halloween."**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '3.5',
      title: 'Könyvtári szavazás — kördiagram',
      difficulty: 6,
      scenario: 'Egy iskola felső tagozatosai (összesen **240 fő**) megszavazták, milyen műfajú könyveket szerezzen be az iskolai könyvtár. Az eredményt a kördiagram mutatja.',
      question: 'Melyik állítás **HAMIS** a felmérés eredményeiről?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Fantasy',
            value: 35,
            color: '#2563eb'
          },
          {
            label: 'Krimi',
            value: 25,
            color: '#ef4444'
          },
          {
            label: 'Ismeretterjesztő',
            value: 20,
            color: '#16a34a'
          },
          {
            label: 'Sci-fi',
            value: 15,
            color: '#f59e0b'
          },
          {
            label: 'Egyéb',
            value: 5,
            color: '#64748b'
          }
        ]
      },
      options: [
        'A fantasy könyvekre szavazók száma 24 fővel több, mint a krimire szavazóké.',
        'Az ismeretterjesztő és a sci-fi kategóriát együtt pontosan 84-en választották.',
        'A krimi kategória körcikkének középponti szöge pontosan 90°.',
        'A fantasy kategória körcikkének középponti szöge pontosan 120°.'
      ],
      answer: 'A fantasy kategória körcikkének középponti szöge pontosan 120°.',
      keywords: ['kördiagram', 'középponti szög', 'százalékszámítás', 'állítások'],
      solution: `Számoljuk ki az egyes kategóriák létszámát (240 főből) és középponti szögét (360°-ból):

- **Fantasy (35%):** $240 \\cdot 0{,}35 = 84$ fő, szöge $360^\\circ \\cdot 0{,}35 = \\mathbf{126^\\circ}$ (nem $120^\\circ$!).
- **Krimi (25%):** $240 \\cdot 0{,}25 = 60$ fő, szöge $360^\\circ \\cdot 0{,}25 = 90^\\circ$. Különbség: $84 - 60 = 24$ fő → igaz.
- **Ismeretterjesztő + Sci-fi ($20\\% + 15\\% = 35\\%$):** $240 \\cdot 0{,}35 = 84$ fő → igaz.

Tehát a negyedik állítás **hamis** (a $120^\\circ$ pontosan $\\frac{1}{3} \\approx 33{,}3\\%$ lenne, nem $35\\%$).`
    }
  }
};
