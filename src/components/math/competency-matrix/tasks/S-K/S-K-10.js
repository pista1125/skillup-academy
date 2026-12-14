export default {
  id: 'S-K-10',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Könyvkölcsönzés a pontdiagramon',
      difficulty: 6,
      scenario: 'A pontdiagram megmutatja, hogy egy **10 fős** olvasókör tagjai hány könyvet kölcsönöztek ki a hónapban (1 pötty = 1 gyerek).',
      question: 'Hány könyvet kellene még együtt kikölcsönözniük, hogy a 10 gyerek **átlaga 4 könyv** legyen?',
      visual: {
        type: 'dotPlot',
        xMin: 1,
        xMax: 5,
        label: 'Kölcsönzött könyvek száma (db)',
        dots: [
          {
            x: 1,
            count: 1
          },
          {
            x: 2,
            count: 3
          },
          {
            x: 3,
            count: 2
          },
          {
            x: 4,
            count: 3
          },
          {
            x: 5,
            count: 1
          }
        ]
      },
      options: ['4 könyvet', '8 könyvet', '10 könyvet', '14 könyvet'],
      answer: '10 könyvet',
      keywords: ['pontdiagram', 'átlag', 'gyakoriság'],
      solution: `Számoljuk össze, hány könyvet kölcsönöztek eddig összesen!

- 1 könyv: 1 · 1 = 1
- 2 könyv: 3 · 2 = 6
- 3 könyv: 2 · 3 = 6
- 4 könyv: 3 · 4 = 12
- 5 könyv: 1 · 5 = 5

Eddig összesen: 1 + 6 + 6 + 12 + 5 = **30 könyv**.

Ahhoz, hogy 10 gyerek átlaga 4 könyv legyen, összesen 10 · 4 = **40 könyv** kell.
Még ennyi hiányzik: 40 − 30 = **10 könyv**.

*Vigyázz: nem a pöttyök számát (10), hanem a könyvek számát kell összeadni!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Havi kereset — súlyozott átlag',
      difficulty: 6,
      scenario: 'Egy cég 30 dolgozójának havi bruttó fizetését a hisztogram mutatja (ezer Ft-ban, sávközéppel számolva).',
      question: 'Mennyi a **közelítő átlagfizetés**?',
      visual: {
        type: 'histogram',
        xLabel: 'Fizetés (e Ft)',
        yLabel: 'Dolgozók',
        bins: [
          {
            range: '200–249',
            mid: 225,
            count: 5
          },
          {
            range: '250–299',
            mid: 275,
            count: 8
          },
          {
            range: '300–349',
            mid: 325,
            count: 10
          },
          {
            range: '350–399',
            mid: 375,
            count: 4
          },
          {
            range: '400–449',
            mid: 425,
            count: 3
          }
        ]
      },
      options: ['295 e Ft', '305 e Ft', '312 e Ft', '325 e Ft'],
      answer: '312 e Ft',
      keywords: ['hisztogram', 'súlyozott átlag'],
      solution: `**Súlyozott átlag sávközepekkel:**

$$\\bar{x} = \\dfrac{225 \\cdot 5 + 275 \\cdot 8 + 325 \\cdot 10 + 375 \\cdot 4 + 425 \\cdot 3}{30}$$

Részszámítások: $1125 + 2200 + 3250 + 1500 + 1275 = 9350$.

$$\\bar{x} = \\dfrac{9350}{30} \\approx \\mathbf{311{,}7}$$

Kerekítve **312 e Ft**.

**A helyes válasz: 312 e Ft.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Napi képernyőidő — becsült átlag',
      difficulty: 6,
      scenario: 'Egy 25 fős nyolcadik osztály diákjainak napi átlagos képernyőidejét (percben) 30 perces sávokba sorolták. A becsült átlagot az egyes sávok **középértékével** (osztályközép: 45, 75, 105, 135, 165 perc) számoljuk ki.',
      question: 'Mennyi a diákok becsült napi átlagos képernyőideje?',
      visual: {
        type: 'histogram',
        bins: [
          {
            range: '30–60',
            count: 4
          },
          {
            range: '60–90',
            count: 8
          },
          {
            range: '90–120',
            count: 7
          },
          {
            range: '120–150',
            count: 4
          },
          {
            range: '150–180',
            count: 2
          }
        ],
        xLabel: 'Napi képernyőidő (perc)',
        yLabel: 'Tanulók száma (fő)'
      },
      options: ['90,0 perc', '95,4 perc', '105,0 perc', '110,4 perc'],
      answer: '95,4 perc',
      keywords: ['hisztogram', 'osztályközép', 'súlyozott átlag'],
      solution: `**1. Összes tanuló száma:**
$$4 + 8 + 7 + 4 + 2 = 25\\text{ fő}$$

**2. Súlyozott összeg az osztályközepekkel:**
$$45 \\cdot 4 + 75 \\cdot 8 + 105 \\cdot 7 + 135 \\cdot 4 + 165 \\cdot 2 = 180 + 600 + 735 + 540 + 330 = 2385\\text{ perc}$$

**3. Becsült átlag:**
$$\\frac{2385}{25} = \\mathbf{95{,}4\\text{ perc}}$$

*A 105,0 perc az öt sáv közepének súlyozatlan átlaga; a 110,4 perc pedig a felső sávhatárokkal számolt túlbecslés.*`
    }
  }
};
