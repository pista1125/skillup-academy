export default {
  id: 'H-K-50',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Mézeskalács az iskolai vásárra',
      difficulty: 6,
      scenario: 'A mézeskalács-recept **4 tepsi** süteményhez adja meg a hozzávalókat. Az iskolai vásárra **12 tepsi** mézeskalácsot sütnek. A boltban a mézet **200 g-os** üvegekben árulják.',
      question: 'Legalább hány üveg mézet kell venni a 12 tepsihez, és hány gramm méz marad meg belőle?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 12,
        ingredients: [
          {
            name: 'liszt',
            amount: 300,
            unit: 'g'
          },
          {
            name: 'méz',
            amount: 120,
            unit: 'g'
          },
          {
            name: 'vaj',
            amount: 80,
            unit: 'g'
          }
        ],
        highlight: 'méz'
      },
      options: ['2 üveg, 40 g marad', '2 üveg, 60 g marad', '3 üveg, 240 g marad', '1 üveg, 80 g marad'],
      answer: '2 üveg, 40 g marad',
      keywords: ['arányosság', 'recept', 'maradék'],
      solution: `1. Nézzük meg, hányszorosára kell növelni a receptet:
   12 : 4 = **3-szoros** adag kell.

2. Ennyi mézre van szükség:
   3 · 120 = **360 g méz**.

3. Egy üveg 200 g (kevés), **2 üveg** viszont 2 · 200 = **400 g** (elég).
4. Ennyi méz marad meg:
   400 − 360 = **40 g**.

*Vigyázz: ne a 12-vel szorozd meg a 120 grammot — a 120 g már 4 tepsihez elég, nem csak 1-hez!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Alkalmazottak × Termelés',
      difficulty: 7,
      scenario: 'A pontdiagram egy műhelyben az alkalmazottak száma és a napi termékmennyiség közötti kapcsolatot mutatja.',
      question: 'Milyen **összefüggés** látható?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Alkalmazott',
        yLabel: 'Termék (db)',
        xMin: 0,
        xMax: 20,
        yMin: 0,
        yMax: 200,
        points: [
          {
            x: 2,
            y: 40
          },
          {
            x: 4,
            y: 75
          },
          {
            x: 6,
            y: 110
          },
          {
            x: 8,
            y: 135
          },
          {
            x: 10,
            y: 155
          },
          {
            x: 14,
            y: 180
          },
          {
            x: 18,
            y: 190
          }
        ]
      },
      options: [
        'Több alkalmazott → több termék (csökkenő ütemben)',
        'Egyenesen arányos',
        'Fordított arány',
        'Nincs kapcsolat'
      ],
      answer: 'Több alkalmazott → több termék (csökkenő ütemben)',
      keywords: ['pontdiagram', 'telítés'],
      solution: 'A termelés nő, de egyre **kisebb mértékben** — telítéshez közeledve: **több alkalmazott → több termék (csökkenő ütemben)**.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '3.2',
      title: 'Raktárleltár — munkaidő és bérköltség',
      difficulty: 6,
      scenario: 'Egy raktár leltározását **6 dolgozó** egyenletes tempóban **10 óra** alatt végezné el. A raktár azonban legfeljebb **8 órára** zárható be. Minden beosztott dolgozó **3 000 Ft/óra** órabért és ezen felül egy egyszeri **2 500 Ft** étkezési hozzájárulást kap. Csak egész számú dolgozót lehet beosztani.',
      question: 'Ha a **legkevesebb** szükséges dolgozót osztják be úgy, hogy beleférjenek a 8 órába, mennyi idő alatt végeznek, és mennyi lesz a teljes költség?',
      visual: {
        type: 'table',
        caption: 'Leltározás költség- és időadatai',
        headers: ['Tényező', 'Érték'],
        rows: [
          ['Teljes munkamennyiség', '6 fő · 10 óra'],
          ['Maximális zárvatartás', '8 óra'],
          ['Órabér', '3 000 Ft / óra / fő'],
          ['Fix hozzájárulás', '2 500 Ft / fő']
        ]
      },
      options: [
        '7 óra 30 perc; 180 000 Ft',
        '7 óra 30 perc; 197 500 Ft',
        '7 óra 30 perc; 200 000 Ft',
        '8 óra; 212 000 Ft'
      ],
      answer: '7 óra 30 perc; 200 000 Ft',
      keywords: ['fordított arányosság', 'felfelé kerekítés', 'költségszámítás'],
      solution: `**1. Teljes munkamennyiség:** $6 \\cdot 10 = 60$ munkaóra.

**2. Szükséges létszám 8 órán belüli befejezéshez (fordított arányosság):**
$$n \\ge \\frac{60}{8} = 7{,}5 \\implies \\text{legalább } \\mathbf{8\\text{ dolgozó}}\\text{ kell!}$$
(7 dolgozóval $60 : 7 \\approx 8{,}57$ óra lenne, ami túllépi a 8 órát.)

**3. Tényleges munkaidő 8 dolgozóval:**
$$\\frac{60}{8} = 7{,}5\\text{ óra} = \\mathbf{7\\text{ óra }30\\text{ perc}}.$$

**4. Teljes költség:**
- Órabérek ($8 \\cdot 7{,}5 = 60$ munkaóra): $60 \\cdot 3000 = 180\\,000$ Ft.
- Fix hozzájárulások: $8 \\cdot 2500 = 20\\,000$ Ft.
- Összesen: $180\\,000 + 20\\,000 = \\mathbf{200\\,000\\text{ Ft}}$.

*A 180 000 Ft a fix hozzájárulást hagyja ki; a 212 000 Ft pedig 8 teljes órával számol 7,5 óra helyett.*`
    }
  }
};
